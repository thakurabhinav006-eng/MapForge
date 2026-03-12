from fastapi import APIRouter, HTTPException, Query
from services.osmnx_service import get_buildings as _get_buildings

router = APIRouter()


@router.get("/buildings")
def buildings(place: str = Query(..., min_length=2)):
    try:
        return _get_buildings(place)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
