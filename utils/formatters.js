export function formatTemperature(value) {
  return `${Math.round(value)}°C`;
}

export function formatWindSpeed(value) {
  return `${Math.round(value)} km/h`;
}

export function formatHumidity(value) {
  return `${Math.round(value)}%`;
}

export function formatPrecipitation(value) {
  return `${Number(value).toFixed(1)} mm`;
}

export function formatDate(dateString) {
  const date = new Date(`${dateString}T00:00:00`);

  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}
