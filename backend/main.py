from fastapi import FastAPI
from contextlib import asynccontextmanager
from database.init_db import create_tables
import os
from dotenv import load_dotenv
from fastapi.middleware.cors import CORSMiddleware

# Load environment variables
load_dotenv()

# Import routers
from routes.tasks import router as tasks_router

# Setup logging
from config.logging_config import logger

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan events"""
    # Startup
    print("Initializing database...")
    await create_tables()
    print("Database initialized successfully!")

    yield

    # Shutdown
    print("Shutting down...")

# Create FastAPI app
app = FastAPI(
    title="Todo API",
    description="Secure Todo API with JWT authentication and user isolation",
    version="1.0.0",
    lifespan=lifespan
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    # Additional security headers
)

# Include routers
app.include_router(tasks_router, prefix="/api", tags=["tasks"])

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "todo-backend"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=int(os.getenv("PORT", 8000)),
        reload=os.getenv("APP_ENV") == "development"
    )