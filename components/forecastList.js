import {
  formatDate,
  formatPrecipitation,
  formatTemperature,
} from "../utils/formatters.js";

export function renderForecast(container, weatherData) {
  const { daily } = weatherData;

  const items = daily.time
    .slice(0, 5)
    .map(
      (date, index) => `
        <article class="forecast-item">
          <h3 class="forecast-day">${formatDate(date)}</h3>
          <p class="forecast-stat"><strong>High</strong><span>${formatTemperature(
            daily.temperature_2m_max[index]
          )}</span></p>
          <p class="forecast-stat"><strong>Low</strong><span>${formatTemperature(
            daily.temperature_2m_min[index]
          )}</span></p>
          <p class="forecast-stat"><strong>Rain</strong><span>${formatPrecipitation(
            daily.precipitation_sum[index]
          )}</span></p>
        </article>
      `
    )
    .join("");

  container.innerHTML = `
    <section class="forecast-section">
      <h2 class="section-title">5-Day Forecast</h2>
      <p class="section-subtitle">
        Daily highs, lows, and precipitation totals for the selected city.
      </p>
      <div class="forecast-grid">
        ${items}
      </div>
    </section>
  `;
}
