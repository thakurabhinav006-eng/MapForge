const API = import.meta.env.VITE_API_URL || "/api/v1";

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail || "Request failed");
  }
  return res.json();
}

export function fetchNetwork(place: string, networkType = "drive") {
  return fetchJson<GeoJSON.FeatureCollection>(
    `${API}/network?place=${encodeURIComponent(place)}&network_type=${networkType}`
  );
}

export function fetchBuildings(place: string) {
  return fetchJson<GeoJSON.FeatureCollection>(
    `${API}/buildings?place=${encodeURIComponent(place)}`
  );
}

export function fetchRoute(
  origLat: number,
  origLng: number,
  destLat: number,
  destLng: number
) {
  return fetchJson<GeoJSON.FeatureCollection>(
    `${API}/route?orig_lat=${origLat}&orig_lng=${origLng}&dest_lat=${destLat}&dest_lng=${destLng}`
  );
}

export function fetchStats(place: string) {
  return fetchJson<Record<string, number | string>>(
    `${API}/stats?place=${encodeURIComponent(place)}`
  );
}

export function fetchGraph(place: string, networkType = "drive") {
  return fetchJson<{ nodes: GeoJSON.FeatureCollection; edges: GeoJSON.FeatureCollection }>(
    `${API}/graph?place=${encodeURIComponent(place)}&network_type=${networkType}`
  );
}
