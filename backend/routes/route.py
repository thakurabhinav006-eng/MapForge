from fastapi import APIRouter, HTTPException, Query
from services.osmnx_service import get_route as _get_route

router = APIRouter()


@router.get("/route")
def route(
    orig_lat: float = Query(...),
    orig_lng: float = Query(...),
    dest_lat: float = Query(...),
    dest_lng: float = Query(...),
):
    try:
        return _get_route(orig_lat, orig_lng, dest_lat, dest_lng)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
