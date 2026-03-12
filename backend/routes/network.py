from fastapi import APIRouter, HTTPException, Query
from services.osmnx_service import get_network as _get_network

router = APIRouter()


@router.get("/network")
def network(
    place: str = Query(..., min_length=2),
    network_type: str = Query("drive"),
):
    try:
        return _get_network(place, network_type)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
