const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";

export async function getCoordinates(city) {
  const trimmedCity = city?.trim();

  if (!trimmedCity) {
    throw new Error("Please enter at least one city.");
  }

  const url =
    `${GEOCODING_URL}?name=${encodeURIComponent(trimmedCity)}` +
    "&count=1&language=en&format=json";

  let response;

  try {
    response = await fetch(url);
  } catch (error) {
    throw new Error("Failed to fetch data.");
  }

  if (!response.ok) {
    throw new Error("Failed to fetch data.");
  }

  let data;

  try {
    data = await response.json();
  } catch (error) {
    throw new Error("Failed to fetch data.");
  }

  if (!Array.isArray(data.results) || data.results.length === 0) {
    throw new Error("City not found.");
  }

  const place = data.results[0];

  return {
    name: place.name,
    country: place.country,
    latitude: place.latitude,
    longitude: place.longitude,
  };
}
