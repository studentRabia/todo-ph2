from typing import List, Optional
from sqlmodel import Session, select
from src.models.task import Task, TaskCreate, TaskUpdate
from src.schemas.task import TaskResponse
from datetime import datetime


class TaskService:
    """Service class for handling task-related business logic"""

    @staticmethod
    def create_task(session: Session, user_id: str, task_data: TaskCreate) -> Task:
        """
        Create a new task for the specified user
        """
        task = Task(
            user_id=user_id,
            title=task_data.title,
            description=task_data.description,
            completed=getattr(task_data, 'completed', False)  # New tasks are not completed by default unless specified
        )
        session.add(task)
        session.commit()
        session.refresh(task)
        return task

    @staticmethod
    def get_tasks_by_user(
        session: Session,
        user_id: str,
        completed: Optional[bool] = None,
        title_filter: Optional[str] = None,
        start_date_filter: Optional[datetime] = None,
        end_date_filter: Optional[datetime] = None
    ) -> List[Task]:
        """
        Retrieve all tasks for a specific user
        Optionally filter by completion status, title, or date range
        """
        query = select(Task).where(Task.user_id == user_id)

        if completed is not None:
            query = query.where(Task.completed == completed)

        if title_filter:
            query = query.where(Task.title.ilike(f"%{title_filter}%"))

        if start_date_filter:
            query = query.where(Task.created_at >= start_date_filter)

        if end_date_filter:
            query = query.where(Task.created_at <= end_date_filter)

        tasks = session.exec(query).all()
        return tasks

    @staticmethod
    def get_task_by_id_and_user(session: Session, task_id: int, user_id: str) -> Optional[Task]:
        """
        Retrieve a specific task by ID for a specific user
        Ensures user can only access their own tasks
        """
        query = select(Task).where(Task.id == task_id, Task.user_id == user_id)
        task = session.exec(query).first()
        return task

    @staticmethod
    def update_task(session: Session, task_id: int, user_id: str, task_update: TaskUpdate) -> Optional[Task]:
        """
        Update a specific task for a specific user
        """
        task = TaskService.get_task_by_id_and_user(session, task_id, user_id)
        if not task:
            return None

        # Update fields if they are provided in the update request
        if task_update.title is not None:
            task.title = task_update.title
        if task_update.description is not None:
            task.description = task_update.description
        if task_update.completed is not None:
            task.completed = task_update.completed

        # Update the timestamp
        task.updated_at = datetime.utcnow()

        session.add(task)
        session.commit()
        session.refresh(task)
        return task

    @staticmethod
    def delete_task(session: Session, task_id: int, user_id: str) -> bool:
        """
        Delete a specific task for a specific user
        """
        task = TaskService.get_task_by_id_and_user(session, task_id, user_id)
        if not task:
            return False

        session.delete(task)
        session.commit()
        return True

    @staticmethod
    def toggle_task_completion(session: Session, task_id: int, user_id: str) -> Optional[Task]:
        """
        Toggle the completion status of a task
        """
        task = TaskService.get_task_by_id_and_user(session, task_id, user_id)
        if not task:
            return None

        task.completed = not task.completed
        task.updated_at = datetime.utcnow()

        session.add(task)
        session.commit()
        session.refresh(task)
        return task