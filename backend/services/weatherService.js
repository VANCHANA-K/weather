import fetch from "node-fetch";
import { logError, logInfo } from "../utils/logger.js";
import { getCache, setCache } from "./cacheService.js";
import { getCoordinates } from "./geocodingService.js";

const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
const CURRENT_FIELDS = [
  "temperature_2m",
  "relative_humidity_2m",
  "wind_speed_10m",
  "precipitation",
];
const DAILY_FIELDS = [
  "temperature_2m_max",
  "temperature_2m_min",
  "precipitation_sum",
];

function getCacheKey(city) {
  return `weather_${city.trim().toLowerCase()}`;
}

export async function getWeather(city, traceId = "unknown") {
  const cacheKey = getCacheKey(city);
  const cached = getCache(cacheKey);

  if (cached) {
    logInfo("Using cached weather data", {
      traceId,
      city,
      cacheKey,
    });

    return cached;
  }

  try {
    const cityInfo = await getCoordinates(city);
    const url =
      `${FORECAST_URL}?latitude=${cityInfo.latitude}` +
      `&longitude=${cityInfo.longitude}` +
      `&current=${CURRENT_FIELDS.join(",")}` +
      `&daily=${DAILY_FIELDS.join(",")}` +
      "&forecast_days=5&timezone=auto";

    logInfo("Fetching weather from external API", {
      traceId,
      city,
      latitude: cityInfo.latitude,
      longitude: cityInfo.longitude,
    });

    let response;

    try {
      response = await fetch(url);
    } catch (error) {
      const fetchError = new Error("Failed to fetch data.");
      fetchError.statusCode = 502;
      throw fetchError;
    }

    if (!response.ok) {
      const upstreamError = new Error("Failed to fetch data.");
      upstreamError.statusCode = 502;
      throw upstreamError;
    }

    const weatherData = await response.json();
    const hasCurrent = Boolean(weatherData.current);
    const hasDaily = Boolean(weatherData.daily && Array.isArray(weatherData.daily.time));

    if (!hasCurrent || !hasDaily) {
      const invalidResponseError = new Error("Failed to fetch data.");
      invalidResponseError.statusCode = 502;
      throw invalidResponseError;
    }

    const result = {
      cityInfo,
      weatherData,
    };

    setCache(cacheKey, result);

    logInfo("Weather fetched and cached", {
      traceId,
      city,
      cacheKey,
    });

    return result;
  } catch (error) {
    if (error.message === "City not found.") {
      error.statusCode = 404;
      error.expose = true;
    }

    if (!error.statusCode) {
      error.statusCode = 500;
    }

    logError("Weather service failed", {
      traceId,
      city,
      errorMessage: error.message,
      statusCode: error.statusCode,
    });

    throw error;
  }
}
