from sqlmodel import create_engine, Session
from sqlmodel.ext.asyncio.session import AsyncSession
from sqlalchemy.ext.asyncio import create_async_engine
from typing import AsyncGenerator
from contextlib import asynccontextmanager
from config.settings import settings
import os


# Create async engine for SQLModel
# Handle different database types
if settings.database_url.startswith("sqlite"):
    # For SQLite, use the async driver
    db_url = settings.database_url.replace("sqlite:///", "sqlite+aiosqlite:///")
else:
    # For PostgreSQL, use the async driver
    db_url = settings.database_url.replace("postgresql://", "postgresql+asyncpg://")

async_engine = create_async_engine(
    db_url,
    pool_size=5,
    max_overflow=10,
    pool_pre_ping=True,
    pool_recycle=300,
)


# Dependency for getting async database session
async def get_async_session() -> AsyncGenerator[AsyncSession, None]:
    async with AsyncSession(async_engine) as session:
        yield session