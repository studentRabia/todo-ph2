from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime
from pydantic import Field as PydanticField


class TaskBase(SQLModel):
    """Base model for Task with common fields"""
    title: str = Field(min_length=1, max_length=200)
    description: Optional[str] = Field(default=None, max_length=1000)
    completed: bool = False
    start_date: Optional[datetime] = Field(default=None)
    end_date: Optional[datetime] = Field(default=None)


class Task(TaskBase, table=True):
    """Task model for database representation"""
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: str = Field(index=True)  # Index for efficient user-based queries
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


class TaskPublic(TaskBase):
    """Public representation of Task (excludes internal fields)"""
    id: int
    user_id: str
    created_at: datetime
    updated_at: datetime


class TaskUpdate(SQLModel):
    """Model for updating tasks"""
    title: Optional[str] = Field(default=None, min_length=1, max_length=200)
    description: Optional[str] = Field(default=None, max_length=1000)
    completed: Optional[bool] = None
    start_date: Optional[datetime] = Field(default=None)
    end_date: Optional[datetime] = Field(default=None)


class TaskCreate(TaskBase):
    """Model for creating new tasks"""
    # Inherit validation from TaskBase
    pass