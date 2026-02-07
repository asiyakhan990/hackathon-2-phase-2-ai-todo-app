from database.database import get_async_session
from sqlmodel.ext.asyncio.session import AsyncSession
from typing import AsyncGenerator


async def get_db_session() -> AsyncGenerator[AsyncSession, None]:
    async for session in get_async_session():
        yield session