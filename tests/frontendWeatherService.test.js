import { afterEach, describe, expect, it, jest } from "@jest/globals";
import { getWeather } from "../services/weatherService.js";

describe("frontend weather service", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("unwraps backend trace envelope", async () => {
    global.fetch = jest.fn(async () => ({
      ok: true,
      async json() {
        return {
          traceId: "trace-123",
          data: {
            cityInfo: { name: "Bangkok", country: "Thailand" },
            weatherData: { current: { temperature_2m: 31 } },
          },
        };
      },
    }));

    const result = await getWeather("Bangkok");

    expect(global.fetch).toHaveBeenCalledWith(
      "http://localhost:3001/api/weather?city=Bangkok"
    );
    expect(result.cityInfo.name).toBe("Bangkok");
    expect(result.weatherData.current.temperature_2m).toBe(31);
  });

  it("rejects empty city input before issuing a request", async () => {
    await expect(getWeather("   ")).rejects.toThrow(
      "Please enter at least one city."
    );
  });

  it("surfaces backend error messages when the response is not ok", async () => {
    global.fetch = jest.fn(async () => ({
      ok: false,
      async json() {
        return { error: "City not found." };
      },
    }));

    await expect(getWeather("Missing City")).rejects.toThrow("City not found.");
  });

  it("throws a generic error when fetch itself fails", async () => {
    global.fetch = jest.fn(async () => {
      throw new Error("network down");
    });

    await expect(getWeather("Bangkok")).rejects.toThrow("Failed to fetch data.");
  });
});
