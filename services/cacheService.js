const CACHE_TTL = 60 * 60 * 1000;

function getStorage() {
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return null;
    }

    return window.localStorage;
  } catch (error) {
    return null;
  }
}

export function isExpired(timestamp) {
  if (typeof timestamp !== "number" || Number.isNaN(timestamp)) {
    return true;
  }

  return Date.now() - timestamp > CACHE_TTL;
}

export function getCache(key) {
  const storage = getStorage();

  if (!storage || !key) {
    return null;
  }

  let rawValue;

  try {
    rawValue = storage.getItem(key);
  } catch (error) {
    return null;
  }

  if (!rawValue) {
    return null;
  }

  let parsedValue;

  try {
    parsedValue = JSON.parse(rawValue);
  } catch (error) {
    try {
      storage.removeItem(key);
    } catch (removeError) {
      return null;
    }

    return null;
  }

  const isValidShape =
    parsedValue &&
    typeof parsedValue === "object" &&
    "data" in parsedValue &&
    "timestamp" in parsedValue;

  if (!isValidShape || isExpired(parsedValue.timestamp)) {
    try {
      storage.removeItem(key);
    } catch (error) {
      return null;
    }

    return null;
  }

  return parsedValue.data ?? null;
}

export function setCache(key, data) {
  const storage = getStorage();

  if (!storage || !key) {
    return;
  }

  const payload = {
    data,
    timestamp: Date.now(),
  };

  try {
    storage.setItem(key, JSON.stringify(payload));
  } catch (error) {
    return;
  }
}
