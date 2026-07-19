const CACHE_TTL = 1000 * 60 * 30; // 30 minutes
const pendingRequests = new Map(); // tracks requests currently in flight

export async function cachedFetch(key, fetchFn) {
  const cached = sessionStorage.getItem(key);

  if (cached) {
    const { data, timestamp } = JSON.parse(cached);
    if (Date.now() - timestamp <= CACHE_TTL) return data;
  }

  // If this exact key is already being fetched, piggyback on that request
  // instead of starting a duplicate one
  if (pendingRequests.has(key)) {
    return pendingRequests.get(key);
  }

  const promise = (async () => {
    try {
      const data = await fetchFn();
      sessionStorage.setItem(key, JSON.stringify({ data, timestamp: Date.now() }));
      return data;
    } catch (err) {
      if (cached) {
        console.warn(`${key} fetch failed, using stale cache`, err);
        return JSON.parse(cached).data;
      }
      throw err;
    } finally {
      pendingRequests.delete(key);
    }
  })();

  pendingRequests.set(key, promise);
  return promise;
}