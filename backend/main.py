from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os

from routes.network import router as network_router
from routes.buildings import router as buildings_router
from routes.route import router as route_router
from routes.stats import router as stats_router
from routes.graph import router as graph_router

load_dotenv()

app = FastAPI(title="MapForge API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("CORS_ORIGINS", "http://localhost:5173").split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(network_router, prefix="/api/v1")
app.include_router(buildings_router, prefix="/api/v1")
app.include_router(route_router, prefix="/api/v1")
app.include_router(stats_router, prefix="/api/v1")
app.include_router(graph_router, prefix="/api/v1")


@app.get("/health")
def health():
    return {"status": "ok"}
