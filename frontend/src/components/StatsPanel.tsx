import type { StatsData } from "@/types";

interface Props {
  stats: StatsData | null;
  error: string | null;
}

export default function StatsPanel({ stats, error }: Props) {
  if (error) {
    return (
      <div style={panel}>
        <div style={{ color: "#ef4444" }}>{error}</div>
      </div>
    );
  }
  if (!stats) return null;
  return (
    <div style={panel}>
      <div style={{ fontWeight: 600, marginBottom: 6 }}>Network Stats</div>
      {Object.entries(stats).map(([k, v]) => (
        <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
          <span style={{ color: "#94a3b8" }}>{k}</span>
          <span>{typeof v === "number" ? v.toFixed(2) : v}</span>
        </div>
      ))}
    </div>
  );
}

const panel: React.CSSProperties = {
  position: "absolute",
  bottom: 12,
  left: 12,
  zIndex: 1000,
  background: "#1e293b",
  color: "#f1f5f9",
  padding: 14,
  borderRadius: 8,
  maxWidth: 320,
  maxHeight: 300,
  overflowY: "auto",
  boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
};
