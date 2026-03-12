import { useState, useCallback } from "react";
import * as api from "@/api/osmnx";
import type { StatsData, RoutePoints } from "@/types";

export function useMapData() {
  const [geojson, setGeojson] = useState<GeoJSON.FeatureCollection | null>(null);
  const [stats, setStats] = useState<StatsData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = useCallback(async <T>(fn: () => Promise<T>, onSuccess: (d: T) => void) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fn();
      onSuccess(data);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadNetwork = useCallback(
    (place: string, type = "drive") =>
      run(() => api.fetchNetwork(place, type), setGeojson),
    [run]
  );

  const loadBuildings = useCallback(
    (place: string) => run(() => api.fetchBuildings(place), setGeojson),
    [run]
  );

  const loadRoute = useCallback(
    (pts: RoutePoints) =>
      run(
        () => api.fetchRoute(pts.origLat, pts.origLng, pts.destLat, pts.destLng),
        setGeojson
      ),
    [run]
  );

  const loadStats = useCallback(
    (place: string) =>
      run(() => api.fetchStats(place), (d) => {
        setStats(d);
        setGeojson(null);
      }),
    [run]
  );

  const loadGraph = useCallback(
    (place: string, type = "drive") =>
      run(() => api.fetchGraph(place, type), (d) => setGeojson(d.edges)),
    [run]
  );

  return { geojson, stats, loading, error, loadNetwork, loadBuildings, loadRoute, loadStats, loadGraph };
}
