# MapForge

React + FastAPI + OSMnx full-stack map exploration tool.

## Quick Start

### Docker

```bash
docker compose up --build
```

Frontend: http://localhost
Backend: http://localhost:8000/docs

### Manual

**Backend:**
```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173

## API Endpoints

| Endpoint | Params | Description |
|----------|--------|-------------|
| GET /api/v1/network | place, network_type | Street network GeoJSON |
| GET /api/v1/buildings | place | Building footprints GeoJSON |
| GET /api/v1/route | orig_lat, orig_lng, dest_lat, dest_lng | Shortest route GeoJSON |
| GET /api/v1/stats | place | Network statistics |
| GET /api/v1/graph | place, network_type | Nodes + edges GeoJSON |

## Stack

- Frontend: React 18, Vite, Leaflet, TypeScript
- Backend: Python 3.11, FastAPI, OSMnx, GeoPandas
- Infra: Docker Compose, Nginx
