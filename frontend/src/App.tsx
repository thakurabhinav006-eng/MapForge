import { useMapData } from "@/hooks/useMapData";
import MapView from "@/components/MapView";
import Controls from "@/components/Controls";
import StatsPanel from "@/components/StatsPanel";

export default function App() {
  const {
    geojson,
    stats,
    loading,
    error,
    loadNetwork,
    loadBuildings,
    loadRoute,
    loadStats,
    loadGraph,
  } = useMapData();

  return (
    <div style={{ height: "100vh", width: "100vw", position: "relative" }}>
      <Controls
        loading={loading}
        onNetwork={loadNetwork}
        onBuildings={loadBuildings}
        onRoute={loadRoute}
        onStats={loadStats}
        onGraph={loadGraph}
      />
      <MapView geojson={geojson} />
      <StatsPanel stats={stats} error={error} />
    </div>
  );
}
