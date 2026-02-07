# Data Model: Phase-II Frontend UI

**Feature**: 001-frontend-ui
**Date**: 2026-01-08
**Purpose**: Define UI state models and API type contracts

---

## Entity Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                    Frontend State Architecture                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │              AuthContext (Global State)                  │    │
│  │  ┌─────────┐  ┌─────────┐  ┌──────────────────────┐    │    │
│  │  │  User   │  │  Token  │  │  isAuthenticated     │    │    │
│  │  └─────────┘  └─────────┘  └──────────────────────┘    │    │
│  └─────────────────────────────────────────────────────────┘    │
│                              │                                   │
│                              ▼                                   │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │           Component-Local State (Dashboard)              │    │
│  │  ┌─────────┐  ┌─────────┐  ┌──────────────────────┐    │    │
│  │  │ Tasks[] │  │ Loading │  │  Error | Filter/Sort │    │    │
│  │  └─────────┘  └─────────┘  └──────────────────────┘    │    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Core Entities

### User

Represents an authenticated user in the system.

| Field | Type | Description | Source |
|-------|------|-------------|--------|
| id | string (UUID) | Unique identifier | API response |
| name | string | Display name (1-100 chars) | API response |
| email | string | Email address | API response |
| created_at | string (ISO 8601) | Account creation timestamp | API response |

**UI Usage**:
- Displayed in navigation header (name, avatar initials)
- Displayed on profile page
- Used for greeting on dashboard

---

### Task

Represents a todo item owned by a user.

| Field | Type | Description | Source |
|-------|------|-------------|--------|
| id | string (UUID) | Unique identifier | API response |
| title | string | Task title (1-255 chars) | API response / User input |
| description | string | null | Optional description (max 10,000 chars) | API response / User input |
| is_completed | boolean | Completion status | API response / User toggle |
| created_at | string (ISO 8601) | Creation timestamp | API response |
| updated_at | string (ISO 8601) | Last modification timestamp | API response |

**UI Usage**:
- Displayed as cards in task list
- Title shown prominently
- Description preview (first 100 chars)
- Completion indicator (checkbox, strikethrough)
- Timestamps for sorting

---

### AuthToken

JWT token for API authentication.

| Field | Type | Description | Source |
|-------|------|-------------|--------|
| token | string | JWT bearer token | API login/register response |

**UI Usage**:
- Stored in AuthContext state
- Attached to all authenticated API requests
- Cleared on logout or 401 response

---

## UI State Models

### AuthState

Global authentication state managed by AuthContext.

```typescript
interface AuthState {
  user: User | null;           // Current authenticated user
  token: string | null;        // JWT token
  isAuthenticated: boolean;    // Derived: token !== null
  isLoading: boolean;          // Initial auth check in progress
}

interface AuthActions {
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  checkAuth: () => Promise<void>;  // Restore from sessionStorage
}
```

---

### TaskListState

Component-local state for task dashboard.

```typescript
interface TaskListState {
  tasks: Task[];               // Array of user's tasks
  isLoading: boolean;          // Fetching tasks from API
  error: string | null;        // Error message if fetch failed
  filter: FilterOption;        // Current filter selection
  sort: SortOption;            // Current sort selection
}

type FilterOption = 'all' | 'pending' | 'completed';

interface SortOption {
  field: 'created_at' | 'title';
  direction: 'asc' | 'desc';
}
```

---

### FormState (Login/Register/Task)

Form state managed by React Hook Form.

```typescript
interface LoginFormData {
  email: string;
  password: string;
}

interface RegisterFormData {
  name: string;
  email: string;
  password: string;
}

interface TaskFormData {
  title: string;
  description?: string;
}
```

---

## API Response Types

### Standard API Response Wrapper

All API responses follow this format (from backend spec):

```typescript
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
}

interface ApiError {
  code: ErrorCode;
  message: string;
}

type ErrorCode =
  | 'VALIDATION_ERROR'
  | 'INVALID_CREDENTIALS'
  | 'TOKEN_EXPIRED'
  | 'TOKEN_INVALID'
  | 'UNAUTHORIZED'
  | 'FORBIDDEN'
  | 'NOT_FOUND'
  | 'EMAIL_EXISTS'
  | 'INTERNAL_ERROR';
```

---

### Auth API Types

```typescript
// POST /api/auth/register
interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

// POST /api/auth/login
interface LoginRequest {
  email: string;
  password: string;
}

// Response for login/register
interface AuthResponse {
  user: User;
  token: string;
}

// GET /api/auth/me
type MeResponse = User;
```

---

### Task API Types

```typescript
// POST /api/tasks
interface TaskCreateRequest {
  title: string;
  description?: string | null;
}

// PATCH /api/tasks/{id}
interface TaskUpdateRequest {
  title?: string;
  description?: string | null;
  is_completed?: boolean;
}

// GET /api/tasks
type TaskListResponse = Task[];

// GET/POST/PATCH /api/tasks/{id}
type TaskResponse = Task;

// DELETE /api/tasks/{id}
interface DeleteResponse {
  message: string;
}
```

---

## Validation Schemas (Zod)

```typescript
import { z } from 'zod';

// Email validation
const emailSchema = z
  .string()
  .min(1, 'Email is required')
  .email('Please enter a valid email address')
  .max(255);

// Password validation
const passwordSchema = z
  .string()
  .min(1, 'Password is required')
  .min(8, 'Password must be at least 8 characters');

// Name validation
const nameSchema = z
  .string()
  .min(1, 'Name is required')
  .max(100, 'Name must be less than 100 characters')
  .trim();

// Login form schema
export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Password is required'),
});

// Register form schema
export const registerSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  password: passwordSchema,
});

// Task form schema
export const taskSchema = z.object({
  title: z
    .string()
    .min(1, 'Title is required')
    .max(255, 'Title must be less than 255 characters')
    .trim(),
  description: z
    .string()
    .max(10000, 'Description must be less than 10,000 characters')
    .optional()
    .nullable(),
});
```

---

## State Transitions

### Authentication Flow

```
┌───────────────┐     login()      ┌────────────────┐
│  Logged Out   │ ───────────────> │   Logged In    │
│ (user: null)  │                  │ (user: User)   │
└───────────────┘                  └────────────────┘
        ▲                                  │
        │              logout()            │
        └──────────────────────────────────┘
                   or 401 response
```

### Task Completion Toggle

```
┌────────────────┐   click toggle   ┌────────────────┐
│   Incomplete   │ ───────────────> │   Completed    │
│ is_completed:  │   (optimistic)   │ is_completed:  │
│     false      │                  │     true       │
└────────────────┘                  └────────────────┘
        ▲                                  │
        │          click toggle            │
        └──────────────────────────────────┘
              (revert on API failure)
```

---

## Data Flow Diagram

```
User Action
     │
     ▼
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│  Component  │────>│  API Client  │────>│   Backend   │
│   (React)   │     │  (lib/api)   │     │   (FastAPI) │
└─────────────┘     └──────────────┘     └─────────────┘
     ▲                     │                    │
     │                     │                    │
     │  ┌──────────────────┘                    │
     │  │  Attach JWT token                     │
     │  │  Handle 401 → logout                  │
     │  │                                       │
     │  ▼                                       ▼
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│   Update    │<────│   Process    │<────│   JSON      │
│    State    │     │   Response   │     │  Response   │
└─────────────┘     └──────────────┘     └─────────────┘
```

---

## Next Steps

1. ✅ Data model complete
2. → Create contracts/frontend-api-client.ts
3. → Create quickstart.md
4. → Finalize plan.md
