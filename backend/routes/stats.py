from fastapi import APIRouter, HTTPException, Query
from services.osmnx_service import get_stats as _get_stats

router = APIRouter()


@router.get("/stats")
def stats(place: str = Query(..., min_length=2)):
    try:
        return _get_stats(place)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
