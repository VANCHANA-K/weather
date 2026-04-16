const cache = new Map();
const TTL = 60 * 60 * 1000;

export function getCache(key) {
  const item = cache.get(key);

  if (!item) {
    return null;
  }

  if (Date.now() - item.timestamp > TTL) {
    cache.delete(key);
    return null;
  }

  return item.data;
}

export function setCache(key, data) {
  cache.set(key, {
    data,
    timestamp: Date.now(),
  });
}
