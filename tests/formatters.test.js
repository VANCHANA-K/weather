import { describe, expect, it } from "@jest/globals";
import {
  formatDate,
  formatHumidity,
  formatPrecipitation,
  formatTemperature,
  formatWindSpeed,
} from "../utils/formatters.js";

describe("formatter utilities", () => {
  it("render weather values consistently", () => {
    expect(formatTemperature(30.4)).toBe("30°C");
    expect(formatHumidity(61)).toBe("61%");
    expect(formatWindSpeed(10.2)).toBe("10 km/h");
    expect(formatPrecipitation(2)).toBe("2.0 mm");
  });

  it("formats dates for the forecast UI", () => {
    expect(formatDate("2026-04-16")).toBe("Thu, Apr 16");
  });
});
