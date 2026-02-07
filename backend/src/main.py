from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import os
from dotenv import load_dotenv

from src.api.v1 import tasks
from src.api.v1 import auth
from src.database.session import engine
from src.models.task import Task  # Import to register the table
from src.config.settings import settings

load_dotenv()

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Initialize database
    print("[INFO] Starting up Todo Backend API...")

    # Check if database configuration is present
    if not settings.database_url:
        print("[WARNING] Database URL not configured, using SQLite fallback")
    else:
        print("[INFO] Database URL configured")

    # Initialize database
    print("[INFO] Initializing database connection...")
    try:
        from sqlmodel import SQLModel
        SQLModel.metadata.create_all(engine)
        print("[SUCCESS] Database connection established and tables created")
    except Exception as e:
        print(f"[ERROR] Database initialization failed: {e}")
        raise

    # Check authentication configuration
    if not settings.better_auth_secret or len(settings.better_auth_secret) < 16:
        print("[WARNING] Authentication secret not configured or too short")
    else:
        print("[INFO] Authentication system configured")

    # API server status
    print("[INFO] API server ready to accept connections")
    print(f"[INFO] Environment: {settings.environment}")
    print(f"[INFO] Version: {app.version}")

    yield

    # Shutdown: Cleanup if needed
    print("[INFO] Shutting down Todo Backend API...")

from fastapi.openapi.docs import get_swagger_ui_html
from fastapi.openapi.utils import get_openapi

app = FastAPI(
    title="Todo Backend API",
    description="A secure and scalable todo backend API with JWT authentication and user isolation",
    version="1.0.0",
    lifespan=lifespan,
    # Add contact and license info
    contact={
        "name": "Todo App Support",
        "url": "http://todo-app.example.com/contact"
    },
    license_info={
        "name": "MIT License",
        "url": "https://opensource.org/licenses/MIT",
    },
    # Add custom OpenAPI configuration
    swagger_ui_parameters={"defaultModelsExpandDepth": -1}  # Hide default models
)

# Add CORS middleware for frontend domain access
allowed_origins = settings.allowed_origins.split(",") if settings.allowed_origins else ["*"]
print(f"CORS configured for origins: {allowed_origins}")

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    # Expose authorization header for frontend to read JWT responses
    expose_headers=["Authorization"]
)

# Include API routes
app.include_router(tasks.router, prefix="/api", tags=["tasks"])
app.include_router(auth.router, prefix="/api", tags=["auth"])

@app.get("/")
def read_root():
    return {"message": "Todo Backend API is running!"}

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "todo-backend"}