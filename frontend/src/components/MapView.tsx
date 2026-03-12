import { useEffect, useRef } from "react";
import { MapContainer, TileLayer, GeoJSON, useMap } from "react-leaflet";
import type { FeatureCollection } from "geojson";

function FitBounds({ data }: { data: FeatureCollection | null }) {
  const map = useMap();
  useEffect(() => {
    if (!data?.features?.length) return;
    const layer = L.geoJSON(data);
    const bounds = layer.getBounds();
    if (bounds.isValid()) map.fitBounds(bounds, { padding: [30, 30] });
  }, [data, map]);
  return null;
}

interface Props {
  geojson: FeatureCollection | null;
}

export default function MapView({ geojson }: Props) {
  const key = useRef(0);

  useEffect(() => {
    key.current += 1;
  }, [geojson]);

  return (
    <MapContainer
      center={[40.7128, -74.006]}
      zoom={13}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {geojson && (
        <GeoJSON
          key={key.current}
          data={geojson}
          style={() => ({ color: "#3b82f6", weight: 2, fillOpacity: 0.15 })}
        />
      )}
      <FitBounds data={geojson} />
    </MapContainer>
  );
}
