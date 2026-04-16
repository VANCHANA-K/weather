import { afterEach, describe, expect, it, jest } from "@jest/globals";
import { getCache, setCache } from "../backend/services/cacheService.js";

afterEach(() => {
  jest.useRealTimers();
});

describe("backend cache service", () => {
  it("returns stored values for the same key", () => {
    const key = `weather_test_${Date.now()}`;
    const payload = {
      cityInfo: { name: "Bangkok" },
      weatherData: { current: { temperature_2m: 30 } },
    };

    setCache(key, payload);

    expect(getCache(key)).toEqual(payload);
  });

  it("returns null for missing cache keys", () => {
    expect(getCache(`missing_${Date.now()}`)).toBeNull();
  });

  it("expires stale cache entries", () => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date("2026-04-16T00:00:00.000Z"));

    const key = "weather_expired";
    const payload = { weatherData: { current: { temperature_2m: 28 } } };

    setCache(key, payload);

    jest.setSystemTime(new Date("2026-04-16T02:00:00.000Z"));

    expect(getCache(key)).toBeNull();
  });
});
