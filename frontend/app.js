import { renderCityComparison } from "../components/cityComparison.js";
import { renderCurrentWeather } from "../components/currentWeather.js";
import { renderForecast } from "../components/forecastList.js";
import { getWeather } from "../services/weatherService.js";

const form = document.getElementById("weather-form");
const cityInput = document.getElementById("city-input");
const submitButton = document.getElementById("submit-button");
const errorBox = document.getElementById("error");
const loadingBox = document.getElementById("loading");
const currentWeatherContainer = document.getElementById("current-weather");
const forecastContainer = document.getElementById("forecast");
const comparisonContainer = document.getElementById("comparison");

function clearUI() {
  currentWeatherContainer.innerHTML = "";
  forecastContainer.innerHTML = "";
  comparisonContainer.innerHTML = "";
}

function clearError() {
  errorBox.textContent = "";
}

function showError(message) {
  errorBox.textContent = message;
}

function showLoading() {
  loadingBox.classList.remove("hidden");
}

function hideLoading() {
  loadingBox.classList.add("hidden");
}

function disableButton() {
  submitButton.disabled = true;
  submitButton.textContent = "Loading...";
}

function enableButton() {
  submitButton.disabled = false;
  submitButton.textContent = "Get Weather";
}

function parseCities(rawInput) {
  return rawInput
    .split(",")
    .map((city) => city.trim())
    .filter(Boolean);
}

async function getCityWeather(city) {
  return getWeather(city);
}

async function handleSingleCity(city) {
  const result = await getCityWeather(city);
  clearUI();
  renderCurrentWeather(currentWeatherContainer, result.cityInfo, result.weatherData);
  renderForecast(forecastContainer, result.weatherData);
}

async function handleMultiCity(cities) {
  const results = await Promise.all(cities.map((city) => getCityWeather(city)));
  clearUI();
  renderCityComparison(comparisonContainer, results);
}

function getUserFriendlyError(message = "") {
  if (message.includes("Please enter at least one city.")) {
    return "Please enter a city.";
  }

  if (message.includes("City not found.")) {
    return "City not found. Try another city.";
  }

  if (message.toLowerCase().includes("fetch")) {
    return "Network error. Please check your internet and try again.";
  }

  return "Something went wrong. Please try again.";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  clearError();

  const rawInput = cityInput.value.trim();

  if (!rawInput) {
    showError("Please enter a city.");
    return;
  }

  const cities = parseCities(rawInput);

  showLoading();
  disableButton();

  try {
    if (cities.length === 1) {
      await handleSingleCity(cities[0]);
      return;
    }

    await handleMultiCity(cities);
  } catch (error) {
    showError(getUserFriendlyError(error.message));
  } finally {
    hideLoading();
    enableButton();
  }
});
