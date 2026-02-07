from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime
from sqlalchemy import Index


class TaskBase(SQLModel):
    user_id: str = Field(index=True)  # Foreign key reference to User.id
    title: str = Field(min_length=1, max_length=255)
    description: Optional[str] = Field(default=None, max_length=1000)
    completed: bool = Field(default=False)


class Task(TaskBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow, nullable=False)

    # SQLAlchemy indexes
    __table_args__ = (
        Index('idx_user_id', 'user_id'),
        Index('idx_completed', 'completed'),
        Index('idx_user_completed', 'user_id', 'completed'),
    )


class TaskUpdate(TaskBase):
    title: str
    description: Optional[str] = None
    completed: bool