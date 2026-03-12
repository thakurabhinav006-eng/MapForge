from fastapi import APIRouter, HTTPException, Query
from services.osmnx_service import get_graph as _get_graph

router = APIRouter()


@router.get("/graph")
def graph(
    place: str = Query(..., min_length=2),
    network_type: str = Query("drive"),
):
    try:
        return _get_graph(place, network_type)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
