from sqlmodel import SQLModel
from database.database import async_engine
from models.user import User  # noqa: F401
from models.task import Task  # noqa: F401


async def create_tables():
    """Create all database tables"""
    async with async_engine.begin() as conn:
        # Create tables
        await conn.run_sync(SQLModel.metadata.create_all)