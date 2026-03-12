import osmnx as ox
import networkx as nx
import json
from shapely.geometry import mapping


def get_network(place: str, network_type: str = "drive"):
    G = ox.graph_from_place(place, network_type=network_type)
    gdf_edges = ox.graph_to_gdfs(G, nodes=False)
    return json.loads(gdf_edges.to_json())


def get_buildings(place: str):
    tags = {"building": True}
    gdf = ox.features_from_place(place, tags=tags)
    gdf = gdf[gdf.geometry.type.isin(["Polygon", "MultiPolygon"])]
    gdf = gdf.reset_index()
    cols = [c for c in gdf.columns if gdf[c].dtype == object and c != "geometry"]
    for c in cols:
        gdf[c] = gdf[c].astype(str)
    return json.loads(gdf[["geometry", "building", "name"]].to_json())


def get_route(orig_lat: float, orig_lng: float, dest_lat: float, dest_lng: float):
    north = max(orig_lat, dest_lat) + 0.01
    south = min(orig_lat, dest_lat) - 0.01
    east = max(orig_lng, dest_lng) + 0.01
    west = min(orig_lng, dest_lng) - 0.01
    G = ox.graph_from_bbox(bbox=(north, south, east, west), network_type="drive")
    orig_node = ox.nearest_nodes(G, orig_lng, orig_lat)
    dest_node = ox.nearest_nodes(G, dest_lng, dest_lat)
    route = nx.shortest_path(G, orig_node, dest_node, weight="length")
    route_gdf = ox.routing.route_to_gdf(G, route)
    return json.loads(route_gdf.to_json())


def get_stats(place: str):
    G = ox.graph_from_place(place, network_type="drive")
    stats = ox.stats.basic_stats(G)
    clean = {k: v for k, v in stats.items() if isinstance(v, (int, float, str))}
    return clean


def get_graph(place: str, network_type: str = "drive"):
    G = ox.graph_from_place(place, network_type=network_type)
    gdf_nodes, gdf_edges = ox.graph_to_gdfs(G)
    return {
        "nodes": json.loads(gdf_nodes.to_json()),
        "edges": json.loads(gdf_edges.to_json()),
    }
