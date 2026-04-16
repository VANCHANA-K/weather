export async function getWeather(city) {
  const trimmedCity = city?.trim();

  if (!trimmedCity) {
    throw new Error("Please enter at least one city.");
  }

  const url = `http://localhost:3001/api/weather?city=${encodeURIComponent(trimmedCity)}`;

  let response;

  try {
    response = await fetch(url);
  } catch (error) {
    throw new Error("Failed to fetch data.");
  }

  let payload;

  try {
    payload = await response.json();
  } catch (error) {
    throw new Error("Failed to fetch data.");
  }

  if (!response.ok) {
    throw new Error(payload.error || "Failed to fetch data.");
  }

  return payload.data ?? payload;
}
