# Data Model: Phase-II Full-Stack Backend

**Feature:** 002-phase2-fullstack-backend
**Date:** 2026-01-08
**Database:** Neon Serverless PostgreSQL
**ORM:** SQLModel

---

## Entity Overview

| Entity | Description | Relationships |
|--------|-------------|---------------|
| User | Registered user account | Has many Tasks |
| Task | Todo item belonging to a user | Belongs to User |

---

## 1. User Entity

### Purpose
Represents a registered user who can authenticate and manage their own tasks.

### Fields

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| `id` | UUID | PK, auto-generated | Unique identifier |
| `name` | VARCHAR(100) | NOT NULL | User's display name |
| `email` | VARCHAR(255) | NOT NULL, UNIQUE, INDEX | Login identifier |
| `password_hash` | VARCHAR(255) | NOT NULL | bcrypt hashed password |
| `created_at` | TIMESTAMP WITH TZ | NOT NULL, DEFAULT NOW() | Account creation time |
| `updated_at` | TIMESTAMP WITH TZ | NOT NULL, DEFAULT NOW() | Last update time |

### Indexes
- `idx_users_email` on `email` (for login lookup)

### Validation Rules
- `name`: 1-100 characters, trimmed, no leading/trailing whitespace
- `email`: Valid email format, case-insensitive for lookup, max 255 chars
- `password`: Minimum 8 characters (validated before hashing)

### SQLModel Definition

```python
from sqlmodel import SQLModel, Field
from datetime import datetime
from uuid import UUID, uuid4

class User(SQLModel, table=True):
    __tablename__ = "users"

    id: UUID = Field(default_factory=uuid4, primary_key=True)
    name: str = Field(max_length=100)
    email: str = Field(max_length=255, unique=True, index=True)
    password_hash: str = Field(max_length=255)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
```

### SQL DDL

```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
```

---

## 2. Task Entity

### Purpose
Represents a todo item owned by a specific user.

### Fields

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| `id` | UUID | PK, auto-generated | Unique identifier |
| `user_id` | UUID | FK → users.id, NOT NULL, INDEX | Owner reference |
| `title` | VARCHAR(255) | NOT NULL | Task title/summary |
| `description` | TEXT | NULLABLE | Optional detailed description |
| `is_completed` | BOOLEAN | NOT NULL, DEFAULT FALSE | Completion status |
| `created_at` | TIMESTAMP WITH TZ | NOT NULL, DEFAULT NOW() | Task creation time |
| `updated_at` | TIMESTAMP WITH TZ | NOT NULL, DEFAULT NOW() | Last update time |

### Indexes
- `idx_tasks_user_id` on `user_id` (for user task queries)
- `idx_tasks_created_at` on `created_at DESC` (for ordering)

### Validation Rules
- `title`: 1-255 characters, trimmed, required
- `description`: Optional, max 10,000 characters
- `is_completed`: Boolean only

### Foreign Key Behavior
- `ON DELETE CASCADE`: When user is deleted, all their tasks are deleted

### SQLModel Definition

```python
from sqlmodel import SQLModel, Field
from datetime import datetime
from uuid import UUID, uuid4

class Task(SQLModel, table=True):
    __tablename__ = "tasks"

    id: UUID = Field(default_factory=uuid4, primary_key=True)
    user_id: UUID = Field(foreign_key="users.id", index=True)
    title: str = Field(max_length=255)
    description: str | None = Field(default=None)
    is_completed: bool = Field(default=False)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
```

### SQL DDL

```sql
CREATE TABLE tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    is_completed BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_tasks_user_id ON tasks(user_id);
CREATE INDEX idx_tasks_created_at ON tasks(created_at DESC);
```

---

## Entity Relationship Diagram

```
┌─────────────────────────────────┐
│            users                │
├─────────────────────────────────┤
│ id          UUID PK             │
│ name        VARCHAR(100)        │
│ email       VARCHAR(255) UNIQUE │
│ password_hash VARCHAR(255)      │
│ created_at  TIMESTAMPTZ         │
│ updated_at  TIMESTAMPTZ         │
└───────────────┬─────────────────┘
                │
                │ 1:N (user has many tasks)
                │ ON DELETE CASCADE
                │
┌───────────────▼─────────────────┐
│            tasks                │
├─────────────────────────────────┤
│ id          UUID PK             │
│ user_id     UUID FK → users.id  │
│ title       VARCHAR(255)        │
│ description TEXT                │
│ is_completed BOOLEAN            │
│ created_at  TIMESTAMPTZ         │
│ updated_at  TIMESTAMPTZ         │
└─────────────────────────────────┘
```

---

## Request/Response Schemas (Pydantic)

### User Schemas

```python
from pydantic import BaseModel, EmailStr, Field
from datetime import datetime
from uuid import UUID

# Request schemas
class UserRegisterRequest(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    email: EmailStr
    password: str = Field(min_length=8)

class UserLoginRequest(BaseModel):
    email: EmailStr
    password: str

# Response schemas
class UserResponse(BaseModel):
    id: UUID
    name: str
    email: str
    created_at: datetime

    class Config:
        from_attributes = True

class AuthResponse(BaseModel):
    user: UserResponse
    token: str
```

### Task Schemas

```python
from pydantic import BaseModel, Field
from datetime import datetime
from uuid import UUID

# Request schemas
class TaskCreateRequest(BaseModel):
    title: str = Field(min_length=1, max_length=255)
    description: str | None = Field(default=None, max_length=10000)

class TaskUpdateRequest(BaseModel):
    title: str | None = Field(default=None, min_length=1, max_length=255)
    description: str | None = Field(default=None, max_length=10000)
    is_completed: bool | None = None

# Response schemas
class TaskResponse(BaseModel):
    id: UUID
    title: str
    description: str | None
    is_completed: bool
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
```

### Common Schemas

```python
from pydantic import BaseModel
from typing import TypeVar, Generic

T = TypeVar('T')

class ApiSuccessResponse(BaseModel, Generic[T]):
    success: bool = True
    data: T

class ApiErrorDetail(BaseModel):
    code: str
    message: str

class ApiErrorResponse(BaseModel):
    success: bool = False
    error: ApiErrorDetail
```

---

## State Transitions

### Task Completion State

```
┌──────────────┐                    ┌──────────────┐
│ is_completed │  PATCH {           │ is_completed │
│    false     │  is_completed:true │    true      │
│  (pending)   │ ─────────────────> │ (completed)  │
│              │                    │              │
│              │ <───────────────── │              │
└──────────────┘  PATCH {           └──────────────┘
                  is_completed:false
```

### User Lifecycle

```
Anonymous ──[POST /auth/register]──> Registered
                                         │
                                         v
Registered ──[POST /auth/login]───> Authenticated (has JWT)
                                         │
                                         v
Authenticated ──[JWT expires]────> Must re-login
```

---

## Query Patterns

### User Queries

```sql
-- Find user by email (login)
SELECT * FROM users WHERE email = :email LIMIT 1;

-- Get user by ID (from JWT)
SELECT * FROM users WHERE id = :user_id LIMIT 1;
```

### Task Queries (User Isolation Enforced)

```sql
-- List all tasks for user (ordered by creation date DESC)
SELECT * FROM tasks
WHERE user_id = :current_user_id
ORDER BY created_at DESC;

-- Get single task (with ownership check)
SELECT * FROM tasks
WHERE id = :task_id AND user_id = :current_user_id
LIMIT 1;

-- Create task
INSERT INTO tasks (user_id, title, description)
VALUES (:current_user_id, :title, :description)
RETURNING *;

-- Update task (with ownership check)
UPDATE tasks
SET title = COALESCE(:title, title),
    description = COALESCE(:description, description),
    is_completed = COALESCE(:is_completed, is_completed),
    updated_at = NOW()
WHERE id = :task_id AND user_id = :current_user_id
RETURNING *;

-- Delete task (with ownership check)
DELETE FROM tasks
WHERE id = :task_id AND user_id = :current_user_id;
```

---

## Migration Notes

### Initial Migration

Run these SQL statements in order:

1. Create users table
2. Create tasks table (depends on users)
3. Create indexes

SQLModel can auto-create tables with:
```python
SQLModel.metadata.create_all(engine)
```

### Future Considerations (Out of Scope)
- Soft deletes (add `deleted_at` column)
- Task ordering (add `position` column)
- Task due dates (add `due_at` column)
- Categories/tags (new junction table)
