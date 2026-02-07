from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime


class UserBase(SQLModel):
    id: str = Field(primary_key=True)
    email: Optional[str] = Field(default=None)
    name: Optional[str] = Field(default=None, max_length=255)


class User(UserBase, table=True):
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow, nullable=False)