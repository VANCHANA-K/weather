import {
  formatHumidity,
  formatPrecipitation,
  formatTemperature,
  formatWindSpeed,
} from "../utils/formatters.js";

export function renderCurrentWeather(container, cityInfo, weatherData) {
  const current = weatherData.current;

  container.innerHTML = `
    <article class="weather-card">
      <header class="weather-card__header">
        <div>
          <p class="eyebrow">Current Conditions</p>
          <h2 class="location-name">${cityInfo.name}</h2>
          <p class="location-country">${cityInfo.country}</p>
          <p class="weather-summary">
            Live weather snapshot with the additional variables required for Phase 1.
          </p>
        </div>
        <strong class="current-temp">${formatTemperature(current.temperature_2m)}</strong>
      </header>
      <div class="weather-metrics">
        <div class="metric">
          <span class="metric-label">Humidity</span>
          <p class="metric-value">${formatHumidity(current.relative_humidity_2m)}</p>
        </div>
        <div class="metric">
          <span class="metric-label">Wind Speed</span>
          <p class="metric-value">${formatWindSpeed(current.wind_speed_10m)}</p>
        </div>
        <div class="metric">
          <span class="metric-label">Precipitation</span>
          <p class="metric-value">${formatPrecipitation(current.precipitation)}</p>
        </div>
        <div class="metric">
          <span class="metric-label">Forecast Window</span>
          <p class="metric-value">5 Days</p>
        </div>
      </div>
    </article>
  `;
}
