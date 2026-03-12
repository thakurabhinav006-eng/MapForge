import { useState } from "react";
import type { NetworkType, RoutePoints } from "@/types";

interface Props {
  loading: boolean;
  onNetwork: (place: string, type: NetworkType) => void;
  onBuildings: (place: string) => void;
  onRoute: (pts: RoutePoints) => void;
  onStats: (place: string) => void;
  onGraph: (place: string, type: NetworkType) => void;
}

export default function Controls({
  loading,
  onNetwork,
  onBuildings,
  onRoute,
  onStats,
  onGraph,
}: Props) {
  const [place, setPlace] = useState("Manhattan, New York, USA");
  const [netType, setNetType] = useState<NetworkType>("drive");
  const [origLat, setOrigLat] = useState("40.748");
  const [origLng, setOrigLng] = useState("-73.986");
  const [destLat, setDestLat] = useState("40.758");
  const [destLng, setDestLng] = useState("-73.979");

  return (
    <div style={panel}>
      <input
        style={input}
        value={place}
        onChange={(e) => setPlace(e.target.value)}
        placeholder="Place name"
      />
      <select style={input} value={netType} onChange={(e) => setNetType(e.target.value as NetworkType)}>
        <option value="drive">Drive</option>
        <option value="walk">Walk</option>
        <option value="bike">Bike</option>
        <option value="all">All</option>
      </select>

      <div style={btnRow}>
        <button style={btn} disabled={loading} onClick={() => onNetwork(place, netType)}>
          Network
        </button>
        <button style={btn} disabled={loading} onClick={() => onBuildings(place)}>
          Buildings
        </button>
        <button style={btn} disabled={loading} onClick={() => onStats(place)}>
          Stats
        </button>
        <button style={btn} disabled={loading} onClick={() => onGraph(place, netType)}>
          Graph
        </button>
      </div>

      <div style={{ fontSize: 12, marginTop: 8, color: "#94a3b8" }}>Route</div>
      <div style={btnRow}>
        <input style={{ ...input, width: "48%" }} value={origLat} onChange={(e) => setOrigLat(e.target.value)} placeholder="Orig lat" />
        <input style={{ ...input, width: "48%" }} value={origLng} onChange={(e) => setOrigLng(e.target.value)} placeholder="Orig lng" />
      </div>
      <div style={btnRow}>
        <input style={{ ...input, width: "48%" }} value={destLat} onChange={(e) => setDestLat(e.target.value)} placeholder="Dest lat" />
        <input style={{ ...input, width: "48%" }} value={destLng} onChange={(e) => setDestLng(e.target.value)} placeholder="Dest lng" />
      </div>
      <button
        style={btn}
        disabled={loading}
        onClick={() =>
          onRoute({
            origLat: +origLat,
            origLng: +origLng,
            destLat: +destLat,
            destLng: +destLng,
          })
        }
      >
        Find Route
      </button>

      {loading && <div style={{ marginTop: 8, color: "#3b82f6" }}>Loading...</div>}
    </div>
  );
}

const panel: React.CSSProperties = {
  position: "absolute",
  top: 12,
  left: 12,
  zIndex: 1000,
  background: "#1e293b",
  color: "#f1f5f9",
  padding: 16,
  borderRadius: 8,
  width: 280,
  display: "flex",
  flexDirection: "column",
  gap: 6,
  boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
};
const input: React.CSSProperties = {
  padding: "6px 10px",
  borderRadius: 4,
  border: "1px solid #334155",
  background: "#0f172a",
  color: "#f1f5f9",
  fontSize: 13,
  width: "100%",
  boxSizing: "border-box",
};
const btn: React.CSSProperties = {
  padding: "6px 12px",
  borderRadius: 4,
  border: "none",
  background: "#3b82f6",
  color: "#fff",
  cursor: "pointer",
  fontSize: 13,
  flex: 1,
};
const btnRow: React.CSSProperties = {
  display: "flex",
  gap: 6,
};
