export type NetworkType = "drive" | "walk" | "bike" | "all";

export type LayerType = "network" | "buildings" | "route" | "graph";

export interface RoutePoints {
  origLat: number;
  origLng: number;
  destLat: number;
  destLng: number;
}

export interface StatsData {
  [key: string]: number | string;
}
