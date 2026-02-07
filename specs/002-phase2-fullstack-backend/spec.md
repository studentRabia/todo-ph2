# Phase-II Full-Stack Todo Application Specification

**Feature ID:** 002-phase2-fullstack-backend
**Version:** 1.0.0
**Status:** Draft
**Created:** 2026-01-08
**Branch:** 002-phase2-fullstack-backend

---

## 1. System Overview

### 1.1 Purpose

Build a production-ready full-stack Todo application that demonstrates premium quality across frontend UI, backend API, database design, and authentication. This specification covers the complete integration of the existing premium frontend (Phase I) with a new FastAPI backend connected to Neon Serverless PostgreSQL.

### 1.2 System Boundaries

**In Scope:**
- User authentication (register, login, logout) with JWT tokens
- CRUD operations for tasks (create, read, update, delete)
- Task completion toggle functionality
- User-specific data isolation (users only see their own tasks)
- Responsive frontend consuming real backend APIs
- RESTful API with consistent response contract

**Out of Scope:**
- Task sharing between users
- Task categories, tags, or labels
- Due dates, reminders, or notifications
- Task priority levels
- Collaborative features
- Admin panel or user management
- Password reset functionality
- OAuth/social login

### 1.3 User Roles

| Role | Description | Capabilities |
|------|-------------|--------------|
| Anonymous User | Unauthenticated visitor | View login/register pages only |
| Authenticated User | Logged-in user with valid JWT | Full CRUD on own tasks |

---

## 2. Architecture Specification

### 2.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         Client Browser                          │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │              Next.js Frontend (App Router)               │   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐  │   │
│  │  │ Auth Pages  │  │  Dashboard  │  │   API Client    │  │   │
│  │  │ login/reg   │  │   /tasks    │  │ (fetch wrapper) │  │   │
│  │  └─────────────┘  └─────────────┘  └────────┬────────┘  │   │
│  └──────────────────────────────────────────────┼──────────┘   │
└─────────────────────────────────────────────────┼───────────────┘
                                                  │ HTTPS + JWT
                                                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                      FastAPI Backend                            │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                    API Layer (/api/*)                    │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────────┐  │   │
│  │  │  /auth   │  │  /tasks  │  │  /health │  │  /docs  │  │   │
│  │  └────┬─────┘  └────┬─────┘  └──────────┘  └─────────┘  │   │
│  └───────┼─────────────┼────────────────────────────────────┘   │
│          │             │                                        │
│  ┌───────▼─────────────▼────────────────────────────────────┐   │
│  │                  Service Layer                            │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌────────────────┐  │   │
│  │  │ AuthService  │  │ TaskService  │  │  JWTService    │  │   │
│  │  └──────┬───────┘  └──────┬───────┘  └────────────────┘  │   │
│  └─────────┼─────────────────┼──────────────────────────────┘   │
│            │                 │                                  │
│  ┌─────────▼─────────────────▼──────────────────────────────┐   │
│  │              Data Layer (SQLModel ORM)                    │   │
│  │  ┌──────────────┐  ┌──────────────┐                      │   │
│  │  │  User Model  │  │  Task Model  │                      │   │
│  │  └──────────────┘  └──────────────┘                      │   │
│  └──────────────────────────┬───────────────────────────────┘   │
└──────────────────────────────┼──────────────────────────────────┘
                               │ Connection Pool
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│              Neon Serverless PostgreSQL                         │
│  ┌─────────────────┐  ┌─────────────────┐                      │
│  │   users table   │  │   tasks table   │                      │
│  └─────────────────┘  └─────────────────┘                      │
└─────────────────────────────────────────────────────────────────┘
```

### 2.2 Frontend Responsibilities

The Next.js frontend (already implemented in Phase I) handles:

- **UI Rendering:** All visual components, layouts, and styling
- **Form Validation:** Client-side validation with Zod schemas
- **State Management:** React state for UI interactions
- **API Communication:** Fetch wrapper with JWT token attachment
- **Route Protection:** Redirect unauthenticated users to login
- **Loading States:** Skeleton components during data fetches
- **Error Display:** User-friendly error messages from API responses

### 2.3 Backend Responsibilities

The FastAPI backend handles:

- **Authentication:** User registration, login, JWT issuance
- **Authorization:** JWT validation on protected endpoints
- **Business Logic:** Task CRUD operations with user isolation
- **Data Persistence:** SQLModel ORM operations to PostgreSQL
- **Input Validation:** Pydantic models for request validation
- **Error Handling:** Consistent error response format
- **API Documentation:** Auto-generated Swagger/OpenAPI docs

### 2.4 Authentication Flow

```
┌────────┐          ┌──────────┐          ┌─────────┐
│ Client │          │ Frontend │          │ Backend │
└───┬────┘          └────┬─────┘          └────┬────┘
    │  Enter credentials │                     │
    │──────────────────>│                      │
    │                    │  POST /api/auth/login
    │                    │─────────────────────>│
    │                    │                      │ Validate credentials
    │                    │                      │ Generate JWT
    │                    │   { token, user }    │
    │                    │<─────────────────────│
    │                    │ Store token (memory) │
    │   Redirect to /tasks                      │
    │<──────────────────│                      │
    │                    │                      │
    │  Request tasks     │                      │
    │──────────────────>│                      │
    │                    │ GET /api/tasks       │
    │                    │ Authorization: Bearer│
    │                    │─────────────────────>│
    │                    │                      │ Validate JWT
    │                    │                      │ Extract user_id
    │                    │                      │ Query user's tasks
    │                    │   { tasks: [...] }   │
    │                    │<─────────────────────│
    │   Display tasks    │                      │
    │<──────────────────│                      │
```

### 2.5 Data Flow

1. **User registers** → Frontend validates → Backend creates user → Returns JWT
2. **User logs in** → Frontend validates → Backend verifies → Returns JWT
3. **User creates task** → Frontend sends with JWT → Backend validates, creates → Returns task
4. **User views tasks** → Frontend requests with JWT → Backend filters by user_id → Returns tasks
5. **User updates task** → Frontend sends with JWT → Backend verifies ownership → Returns updated
6. **User deletes task** → Frontend sends with JWT → Backend verifies ownership → Returns success

---

## 3. Frontend Specification

### 3.1 Pages and Routes

| Route | Page | Auth Required | Description |
|-------|------|---------------|-------------|
| `/` | Home | No | Redirect to `/tasks` if authenticated, `/login` otherwise |
| `/login` | Login | No | Email/password login form |
| `/register` | Register | No | Name/email/password registration form |
| `/tasks` | Dashboard | Yes | Task list with CRUD operations |

### 3.2 UI/UX Principles (from Phase I)

- **Mobile-first responsive design:** 320px to 1440px viewport support
- **8px spacing grid:** All spacing uses multiples of 8px
- **Inter typography:** Primary font for all text
- **Indigo color palette:** Primary brand color (#4F46E5)
- **Immediate feedback:** Loading states, optimistic updates, error messages
- **Accessibility:** WCAG AA compliance, keyboard navigation, screen reader support

### 3.3 State Management

```typescript
// Auth state (React Context or similar)
interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Task state (component-level)
interface TaskState {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
}
```

### 3.4 API Client

```typescript
// frontend/lib/api-client.ts
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const token = getStoredToken(); // From auth context or storage

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });

  return response.json();
}
```

---

## 4. Backend Specification

### 4.1 API Philosophy

- **RESTful design:** Resource-based URLs, proper HTTP verbs
- **Stateless:** No server-side sessions, JWT-only authentication
- **Consistent responses:** All endpoints follow the global response contract
- **User isolation:** All queries scoped to authenticated user's data
- **Input validation:** Pydantic models validate all request bodies

### 4.2 Project Structure

```
backend/
├── src/
│   ├── __init__.py
│   ├── main.py              # FastAPI app entry point
│   ├── config.py            # Environment configuration
│   ├── database.py          # Database connection setup
│   ├── models/
│   │   ├── __init__.py
│   │   ├── user.py          # User SQLModel
│   │   └── task.py          # Task SQLModel
│   ├── schemas/
│   │   ├── __init__.py
│   │   ├── auth.py          # Auth request/response schemas
│   │   ├── task.py          # Task request/response schemas
│   │   └── common.py        # Shared schemas (ApiResponse)
│   ├── services/
│   │   ├── __init__.py
│   │   ├── auth.py          # Authentication logic
│   │   ├── task.py          # Task CRUD logic
│   │   └── jwt.py           # JWT encode/decode
│   ├── api/
│   │   ├── __init__.py
│   │   ├── router.py        # Main API router
│   │   ├── auth.py          # Auth endpoints
│   │   ├── tasks.py         # Task endpoints
│   │   └── health.py        # Health check endpoint
│   └── middleware/
│       ├── __init__.py
│       └── auth.py          # JWT validation middleware
├── tests/
│   ├── __init__.py
│   ├── conftest.py          # Pytest fixtures
│   ├── test_auth.py         # Auth endpoint tests
│   └── test_tasks.py        # Task endpoint tests
├── requirements.txt
├── .env.example
└── README.md
```

### 4.3 Endpoint Summary

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | No | Create new user account |
| POST | `/api/auth/login` | No | Authenticate and get JWT |
| POST | `/api/auth/logout` | Yes | Invalidate token (client-side) |
| GET | `/api/auth/me` | Yes | Get current user profile |
| GET | `/api/tasks` | Yes | List all tasks for user |
| POST | `/api/tasks` | Yes | Create new task |
| GET | `/api/tasks/{id}` | Yes | Get single task by ID |
| PATCH | `/api/tasks/{id}` | Yes | Update task fields |
| DELETE | `/api/tasks/{id}` | Yes | Delete task |
| GET | `/api/health` | No | Health check |

### 4.4 Error Handling

All errors follow the global response contract:

```python
# Standard error response
{
    "success": false,
    "error": {
        "code": "VALIDATION_ERROR",
        "message": "Email is required"
    }
}
```

**Error Codes:**
| Code | HTTP Status | Description |
|------|-------------|-------------|
| `VALIDATION_ERROR` | 400 | Invalid request body or parameters |
| `INVALID_CREDENTIALS` | 401 | Wrong email or password |
| `TOKEN_EXPIRED` | 401 | JWT has expired |
| `TOKEN_INVALID` | 401 | JWT is malformed or invalid |
| `UNAUTHORIZED` | 401 | No token provided |
| `FORBIDDEN` | 403 | User cannot access this resource |
| `NOT_FOUND` | 404 | Resource does not exist |
| `EMAIL_EXISTS` | 409 | Email already registered |
| `INTERNAL_ERROR` | 500 | Unexpected server error |

---

## 5. API Contract Specification

### 5.1 Authentication Endpoints

#### POST /api/auth/register

Create a new user account.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid-string",
      "name": "John Doe",
      "email": "john@example.com",
      "created_at": "2026-01-08T10:30:00Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

**Error Response (409):**
```json
{
  "success": false,
  "error": {
    "code": "EMAIL_EXISTS",
    "message": "An account with this email already exists"
  }
}
```

#### POST /api/auth/login

Authenticate user and receive JWT.

**Request:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid-string",
      "name": "John Doe",
      "email": "john@example.com",
      "created_at": "2026-01-08T10:30:00Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "error": {
    "code": "INVALID_CREDENTIALS",
    "message": "Invalid email or password"
  }
}
```

#### GET /api/auth/me

Get current authenticated user.

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid-string",
    "name": "John Doe",
    "email": "john@example.com",
    "created_at": "2026-01-08T10:30:00Z"
  }
}
```

### 5.2 Task Endpoints

#### GET /api/tasks

List all tasks for authenticated user.

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid-string",
      "title": "Complete project",
      "description": "Finish the todo app",
      "is_completed": false,
      "created_at": "2026-01-08T10:30:00Z",
      "updated_at": "2026-01-08T10:30:00Z"
    }
  ]
}
```

#### POST /api/tasks

Create a new task.

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "title": "Complete project",
  "description": "Finish the todo app"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "uuid-string",
    "title": "Complete project",
    "description": "Finish the todo app",
    "is_completed": false,
    "created_at": "2026-01-08T10:30:00Z",
    "updated_at": "2026-01-08T10:30:00Z"
  }
}
```

#### GET /api/tasks/{id}

Get a single task by ID.

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid-string",
    "title": "Complete project",
    "description": "Finish the todo app",
    "is_completed": false,
    "created_at": "2026-01-08T10:30:00Z",
    "updated_at": "2026-01-08T10:30:00Z"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "Task not found"
  }
}
```

#### PATCH /api/tasks/{id}

Update a task. All fields optional.

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "title": "Updated title",
  "description": "Updated description",
  "is_completed": true
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid-string",
    "title": "Updated title",
    "description": "Updated description",
    "is_completed": true,
    "created_at": "2026-01-08T10:30:00Z",
    "updated_at": "2026-01-08T11:00:00Z"
  }
}
```

#### DELETE /api/tasks/{id}

Delete a task.

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "message": "Task deleted successfully"
  }
}
```

### 5.3 Health Check

#### GET /api/health

Check API health status.

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "status": "healthy",
    "database": "connected",
    "version": "1.0.0"
  }
}
```

---

## 6. Database Specification

### 6.1 Database Technology

- **Database:** Neon Serverless PostgreSQL
- **ORM:** SQLModel (SQLAlchemy + Pydantic)
- **Connection:** Async connection pool via `asyncpg`

### 6.2 Entity Relationship Diagram

```
┌─────────────────────────────────┐
│            users                │
├─────────────────────────────────┤
│ id          UUID PK             │
│ name        VARCHAR(100) NOT NULL│
│ email       VARCHAR(255) UNIQUE │
│ password_hash VARCHAR(255)      │
│ created_at  TIMESTAMP           │
│ updated_at  TIMESTAMP           │
└───────────────┬─────────────────┘
                │
                │ 1:N
                │
┌───────────────▼─────────────────┐
│            tasks                │
├─────────────────────────────────┤
│ id          UUID PK             │
│ user_id     UUID FK → users.id  │
│ title       VARCHAR(255) NOT NULL│
│ description TEXT                │
│ is_completed BOOLEAN DEFAULT false│
│ created_at  TIMESTAMP           │
│ updated_at  TIMESTAMP           │
└─────────────────────────────────┘
```

### 6.3 Table Definitions

#### users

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

#### tasks

```sql
CREATE TABLE tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    is_completed BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_tasks_user_id ON tasks(user_id);
CREATE INDEX idx_tasks_created_at ON tasks(created_at DESC);
```

### 6.4 SQLModel Models

```python
# backend/src/models/user.py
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

# backend/src/models/task.py
class Task(SQLModel, table=True):
    __tablename__ = "tasks"

    id: UUID = Field(default_factory=uuid4, primary_key=True)
    user_id: UUID = Field(foreign_key="users.id", index=True)
    title: str = Field(max_length=255)
    description: str | None = None
    is_completed: bool = Field(default=False)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
```

---

## 7. Security Specification

### 7.1 Authentication Security

- **Password hashing:** bcrypt with cost factor 12
- **JWT algorithm:** HS256
- **JWT expiration:** 24 hours
- **JWT secret:** Environment variable (minimum 32 characters)
- **No password in responses:** Never return password_hash to client

### 7.2 Authorization Rules

1. **User isolation:** Every task query MUST include `WHERE user_id = :current_user_id`
2. **Ownership verification:** Before update/delete, verify task belongs to user
3. **No admin endpoints:** All users have equal permissions on their own data

### 7.3 Input Validation

- **Email:** Valid email format, max 255 characters
- **Password:** Minimum 8 characters (additional rules optional)
- **Name:** 1-100 characters, no leading/trailing whitespace
- **Task title:** 1-255 characters, trimmed
- **Task description:** Optional, max 10,000 characters

### 7.4 Security Headers

```python
# Middleware to add security headers
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Frontend URL
    allow_credentials=True,
    allow_methods=["GET", "POST", "PATCH", "DELETE"],
    allow_headers=["Authorization", "Content-Type"],
)
```

### 7.5 Token Handling

```python
# JWT payload structure
{
    "sub": "user-uuid-string",  # User ID
    "email": "user@example.com",
    "exp": 1704715200,          # Expiration timestamp
    "iat": 1704628800           # Issued at timestamp
}
```

---

## 8. Non-Functional Requirements

### 8.1 Performance

| Metric | Target |
|--------|--------|
| API response time (p95) | < 500ms |
| Database query time (p95) | < 100ms |
| Frontend page load | < 3s on 3G |
| Time to interactive | < 2s |

### 8.2 Scalability

- **Stateless API:** Horizontally scalable
- **Connection pooling:** Handle concurrent requests efficiently
- **No server-side sessions:** Scale without sticky sessions

### 8.3 Reliability

- **Graceful error handling:** No stack traces in production
- **Database connection retry:** Automatic reconnection on failure
- **Health endpoint:** Enable load balancer health checks

### 8.4 Observability

- **Structured logging:** JSON format for log aggregation
- **Request ID tracking:** Trace requests across layers
- **Error logging:** Full context for debugging

---

## 9. Agentic Responsibility Model

### 9.1 Agent Responsibilities

| Agent | Responsibility |
|-------|----------------|
| **orchestrator** | Coordinate multi-agent workflows, manage dependencies |
| **spec-agent** | Validate specifications, detect conflicts |
| **backend-api-developer** | Implement FastAPI endpoints, SQLModel models |
| **frontend-nextjs-builder** | Update frontend to consume real APIs |
| **auth-architect** | Configure JWT auth flow across stack |
| **qa-security-validator** | Validate security controls, test isolation |

### 9.2 Skill Responsibilities

Skills execute atomic tasks. They do NOT make architectural decisions.

- `/sp.specify` - Create/update specifications
- `/sp.plan` - Generate implementation plans
- `/sp.tasks` - Break plans into atomic tasks
- `/sp.implement` - Execute tasks sequentially
- `/sp.analyze` - Validate cross-artifact consistency

---

## 10. Acceptance Criteria

### 10.1 Authentication Criteria

- [ ] User can register with name, email, password
- [ ] User cannot register with existing email
- [ ] User can login with valid credentials
- [ ] User receives JWT token on successful auth
- [ ] Invalid credentials return appropriate error
- [ ] JWT expires after 24 hours
- [ ] Logout clears token from client

### 10.2 Task Management Criteria

- [ ] Authenticated user can create tasks
- [ ] Authenticated user can view only their tasks
- [ ] Authenticated user can update their tasks
- [ ] Authenticated user can delete their tasks
- [ ] Authenticated user can toggle task completion
- [ ] Unauthenticated requests return 401
- [ ] User cannot access another user's tasks

### 10.3 API Quality Criteria

- [ ] All responses follow global response contract
- [ ] Error messages are user-friendly (no technical jargon)
- [ ] Swagger/OpenAPI documentation is complete
- [ ] Health endpoint returns database status
- [ ] All endpoints have proper HTTP status codes

### 10.4 Frontend Integration Criteria

- [ ] Login form submits to real API
- [ ] Register form submits to real API
- [ ] Dashboard fetches real tasks from API
- [ ] Create task form submits to real API
- [ ] Update task sends to real API
- [ ] Delete task sends to real API
- [ ] Loading states show during API calls
- [ ] Error states display API error messages

### 10.5 Security Criteria

- [ ] Passwords are hashed with bcrypt
- [ ] JWT secret is from environment variable
- [ ] No password_hash in API responses
- [ ] User data isolation is enforced
- [ ] CORS is configured for frontend origin
- [ ] SQL injection is prevented (parameterized queries)

### 10.6 Judge Evaluation Criteria

For hackathon evaluation, the following will be assessed:

1. **Frontend Polish (from Phase I)**
   - Premium look and feel
   - Responsive design quality
   - Interactive feedback

2. **Backend Quality**
   - Clean API design
   - Proper error handling
   - Swagger documentation quality

3. **Integration**
   - Seamless auth flow
   - Real-time data updates
   - Error state handling

4. **Security**
   - Authentication correctness
   - Data isolation
   - Input validation

---

## Appendix A: Environment Variables

### Frontend (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Backend (.env)

```env
DATABASE_URL=postgresql://user:pass@host/dbname
JWT_SECRET=your-super-secret-key-minimum-32-chars
JWT_EXPIRATION_HOURS=24
CORS_ORIGINS=http://localhost:3000
```

---

## Appendix B: Development Setup

### Prerequisites

- Node.js 18+
- Python 3.11+
- PostgreSQL (or Neon account)

### Quick Start

```bash
# Frontend
cd frontend
npm install
npm run dev

# Backend
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn src.main:app --reload
```

---

**Specification Version:** 1.0.0
**Last Updated:** 2026-01-08
**Author:** Claude Opus 4.5 (Agentic)
