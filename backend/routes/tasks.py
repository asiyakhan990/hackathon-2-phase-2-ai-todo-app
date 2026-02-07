from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlmodel.ext.asyncio.session import AsyncSession
from typing import List
from dependencies.auth import get_current_user, verify_user_match
from dependencies.database import get_db_session
from models.task import Task, TaskUpdate
from schemas.task import TaskRequest, TaskUpdateRequest, TaskResponse, TaskListResponse, TaskToggleCompleteRequest
from sqlmodel import select, and_

router = APIRouter()


@router.get("/{user_id}/tasks", response_model=List[TaskResponse])
async def list_tasks(
    user_id: str,
    status_filter: str = Query("all", alias="status"),
    current_user: str = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session)
):
    """
    Get all tasks for a specific user with optional filtering by completion status
    """
    # Verify that the authenticated user matches the requested user
    if current_user != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied: cannot access another user's tasks"
        )

    # Build query based on status filter
    query = select(Task).where(Task.user_id == user_id)

    if status_filter == "completed":
        query = query.where(Task.completed == True)
    elif status_filter == "pending":
        query = query.where(Task.completed == False)

    # Execute query
    result = await db.execute(query)
    tasks = result.scalars().all()

    return tasks


@router.post("/{user_id}/tasks", response_model=TaskResponse, status_code=status.HTTP_201_CREATED)
async def create_task(
    user_id: str,
    task_request: TaskRequest,
    current_user: str = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session)
):
    """
    Create a new task for the specified user
    """
    # Verify that the authenticated user matches the requested user
    if current_user != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied: cannot create task for another user"
        )

    # Create task
    task = Task(
        user_id=user_id,
        title=task_request.title,
        description=task_request.description,
        completed=False  # New tasks are not completed by default
    )

    # Add to database
    db.add(task)
    await db.commit()
    await db.refresh(task)

    return task


@router.get("/{user_id}/tasks/{id}", response_model=TaskResponse)
async def get_task(
    user_id: str,
    id: int,
    current_user: str = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session)
):
    """
    Get a specific task by ID for the specified user
    """
    # Verify that the authenticated user matches the requested user
    if current_user != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied: cannot access another user's tasks"
        )

    # Find task
    result = await db.execute(select(Task).where(and_(Task.id == id, Task.user_id == user_id)))
    task = result.scalar_one_or_none()

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    return task


@router.put("/{user_id}/tasks/{id}", response_model=TaskResponse)
async def update_task(
    user_id: str,
    id: int,
    task_update: TaskUpdateRequest,
    current_user: str = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session)
):
    """
    Update a specific task by ID for the specified user
    """
    # Verify that the authenticated user matches the requested user
    if current_user != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied: cannot update another user's tasks"
        )

    # Find task
    result = await db.execute(select(Task).where(and_(Task.id == id, Task.user_id == user_id)))
    task = result.scalar_one_or_none()

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    # Update task
    task.title = task_update.title
    task.description = task_update.description
    task.completed = task_update.completed

    await db.commit()
    await db.refresh(task)

    return task


@router.delete("/{user_id}/tasks/{id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_task(
    user_id: str,
    id: int,
    current_user: str = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session)
):
    """
    Delete a specific task by ID for the specified user
    """
    # Verify that the authenticated user matches the requested user
    if current_user != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied: cannot delete another user's tasks"
        )

    # Find task
    result = await db.execute(select(Task).where(and_(Task.id == id, Task.user_id == user_id)))
    task = result.scalar_one_or_none()

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    # Delete task
    await db.delete(task)
    await db.commit()

    return


@router.patch("/{user_id}/tasks/{id}/complete", response_model=TaskResponse)
async def toggle_task_complete(
    user_id: str,
    id: int,
    toggle_request: TaskToggleCompleteRequest,
    current_user: str = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session)
):
    """
    Toggle the completion status of a specific task
    """
    # Verify that the authenticated user matches the requested user
    if current_user != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied: cannot update another user's tasks"
        )

    # Find task
    result = await db.execute(select(Task).where(and_(Task.id == id, Task.user_id == user_id)))
    task = result.scalar_one_or_none()

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    # Update completion status
    task.completed = toggle_request.completed

    await db.commit()
    await db.refresh(task)

    return task