from fastapi import FastAPI

from app.database.base import Base
from app.database.connection import engine

# Import Models
import app.models
from app.api.dashboard import router as dashboard_router
from app.api.follow_up import router as followup_router

# Import Routers
from app.api.hcp import router as hcp_router
from app.api.interaction import router as interaction_router
from app.api.ai import router as ai_router
from fastapi.middleware.cors import CORSMiddleware
app = FastAPI(
    title="AI First CRM",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create Database Tables
Base.metadata.create_all(bind=engine)

# Register Routers
app.include_router(hcp_router)
app.include_router(interaction_router)
app.include_router(ai_router)
app.include_router(dashboard_router)
app.include_router(followup_router)


@app.get("/")
def home():
    return {
        "message": "AI First CRM Backend Running Successfully"
    }