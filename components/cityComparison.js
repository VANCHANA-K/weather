import {
  formatHumidity,
  formatPrecipitation,
  formatTemperature,
  formatWindSpeed,
} from "../utils/formatters.js";

export function renderCityComparison(container, results) {
  const cards = results
    .map(({ cityInfo, weatherData }) => {
      const current = weatherData.current;

      return `
        <article class="city-card">
          <h3 class="city-name">${cityInfo.name}, ${cityInfo.country}</h3>
          <p class="city-stat"><strong>Temperature</strong><span>${formatTemperature(
            current.temperature_2m
          )}</span></p>
          <p class="city-stat"><strong>Humidity</strong><span>${formatHumidity(
            current.relative_humidity_2m
          )}</span></p>
          <p class="city-stat"><strong>Wind</strong><span>${formatWindSpeed(
            current.wind_speed_10m
          )}</span></p>
          <p class="city-stat"><strong>Precipitation</strong><span>${formatPrecipitation(
            current.precipitation
          )}</span></p>
        </article>
      `;
    })
    .join("");

  container.innerHTML = `
    <section class="comparison-section">
      <h2 class="section-title">City Comparison</h2>
      <p class="section-subtitle">
        Side-by-side current weather for each city in your comma-separated input.
      </p>
      <div class="comparison-grid">
        ${cards}
      </div>
    </section>
  `;
}
