---
id: 1
title: "Specify todo backend with authentication"
stage: spec
date_iso: 2026-01-09
surface: agent
model: claude-opus-4-5-20251101
feature: todo-backend-auth
branch: 001-todo-backend-auth
user: DELL
command: "/sp.specify"
labels: ["backend", "authentication", "jwt", "api"]
links:
  spec: "../specs/001-todo-backend-auth/spec.md"
  ticket: null
  adr: null
  pr: null
files_yaml:
  - "specs/001-todo-backend-auth/spec.md"
  - "specs/001-todo-backend-auth/checklists/requirements.md"
tests_yaml: []
---

# PHR: Specify todo backend with authentication

## User Input

```
/sp.specify

Project Context:
This project is Hackathon Phase II: Todo Full-Stack Web Application.
Frontend (Next.js App Router + Better Auth) is already completed.
Now specify a production-grade BACKEND ONLY, fully aligned with the constitution and hackathon requirements.

Constitution Compliance (NON-NEGOTIABLE):
- Spec-driven development only
- No manual coding assumptions
- Clear separation of responsibilities
- Security-first architecture
- Professional, judge-level clarity
- Backend must strictly enforce JWT authentication and user isolation
- Backend must never trust frontend user_id blindly

Scope:
This specification covers ONLY the backend system:
- FastAPI service
- SQLModel ORM
- Neon Serverless PostgreSQL
- JWT verification using Better Auth shared secret
- REST API endpoints defined by hackathon
Frontend UI, styling, and client-side logic are OUT OF SCOPE.

Technology Stack (FIXED):
- Language: Python 3.11+
- Framework: FastAPI
- ORM: SQLModel
- Database: Neon Serverless PostgreSQL
- Authentication: JWT verification (Better Auth issued tokens)
- Environment variables:
  - BETTER_AUTH_SECRET
  - Neon_db_url

High-Level Backend Responsibilities:
1. Verify JWT tokens on every request
2. Extract authenticated user identity from JWT
3. Enforce user-level data isolation at query level
4. Provide RESTful CRUD APIs for tasks
5. Persist data reliably in Neon PostgreSQL
6. Return consistent, secure JSON responses
7. Reject all unauthenticated or unauthorized access

System Architecture:
- Stateless FastAPI backend
- JWT-based authentication (no server-side sessions)
- Middleware-based auth enforcement
- Layered architecture:
  - API Routes
  - Auth Middleware
  - Service / Business Logic
  - Database Models
  - Database Session Layer

Authentication & Security Model:
- JWT tokens are issued by Better Auth on the frontend
- Frontend sends JWT in:
  Authorization: Bearer <token>
- Backend must:
  - Validate token signature using BETTER_AUTH_SECRET
  - Validate token expiry
  - Decode token to extract:
    - user_id
    - email (if present)
- If token is missing, invalid, or expired:
  - Return HTTP 401 Unauthorized
- If user_id in URL does not match JWT user:
  - Return HTTP 403 Forbidden
- No endpoint may bypass authentication

JWT Enforcement Rules:
- All `/api/*` routes require JWT
- Authentication is enforced via FastAPI dependency or middleware
- User identity comes ONLY from JWT, never from request body

Database Design:
Tables:
1. users
   - Managed externally by Better Auth
   - Backend treats users as read-only identity references

2. tasks
   - id: integer (primary key)
   - user_id: string (indexed, foreign reference)
   - title: string (1–200 chars, required)
   - description: text (optional, max 1000 chars)
   - completed: boolean (default false)
   - created_at: timestamp
   - updated_at: timestamp

Indexes:
- tasks.user_id
- tasks.completed

API Endpoints (STRICT):
Base path: /api

GET /api/{user_id}/tasks
- List all tasks for authenticated user
- Optional filters:
  - status: all | pending | completed
- Must ignore user_id if it conflicts with JWT user

POST /api/{user_id}/tasks
- Create new task for authenticated user
- title required
- description optional

GET /api/{user_id}/tasks/{id}
- Return task details
- Must verify ownership

PUT /api/{user_id}/tasks/{id}
- Update title and/or description
- Must verify ownership

DELETE /api/{user_id}/tasks/{id}
- Delete task
- Must verify ownership

PATCH /api/{user_id}/tasks/{id}/complete
- Toggle completion status
- Must verify ownership

Important API Rules:
- Backend must ALWAYS filter by JWT user_id
- user_id path parameter is treated as contextual, not authoritative
- Never allow cross-user access
- Always return proper HTTP status codes

Error Handling Standard:
- 401 Unauthorized → missing/invalid JWT
- 403 Forbidden → user mismatch / access violation
- 404 Not Found → task not found
- 422 Validation Error → invalid input
- 500 Internal Server Error → unexpected failure

Response Format:
- JSON only
- Clear, predictable fields
- No sensitive data leakage
- Consistent error schema

Environment Configuration:
- Database connection via Neon_db_url
- JWT secret via BETTER_AUTH_SECRET
- No secrets hardcoded
- Production-ready config loading

Integration with Frontend:
- Backend assumes frontend:
  - Uses Better Auth
  - Attaches JWT to every API request
- Backend responses must be frontend-consumable without transformation
- CORS configured safely for frontend domain

Quality & Professional Standards:
- Clean separation of concerns
- Readable, maintainable structure
- Explicit security checks
- No hacky shortcuts
- Judge-ready documentation clarity

Deliverables:
- Complete spec.md with functional requirements
- API contract specification
- Security requirements
- Database schema specification
- Authentication flow specification
- Error handling specification
```

## Response Summary

Created a comprehensive specification for the Todo Backend with Authentication feature. The specification includes:

- User scenarios for creating and managing personal tasks (P1 priority)
- Secure authentication and authorization (P1 priority)
- Task status management (P2 priority)
- Edge cases for error handling
- 24 functional requirements covering JWT validation, user isolation, CRUD operations, API endpoints, and security
- Two key entities (Task and User)
- 7 measurable success criteria focusing on functionality, security, and performance

The specification ensures that the backend will:
- Validate JWT tokens using BETTER_AUTH_SECRET
- Extract user_id from JWT payload for data isolation
- Only allow users to access their own tasks
- Provide proper error handling with appropriate HTTP status codes
- Connect to Neon Serverless PostgreSQL using FastAPI and SQLModel
- Maintain security through proper authentication and authorization

## Outcome

Specification successfully created at `specs/001-todo-backend-auth/spec.md` with validation checklist. The spec is ready for the planning phase and meets all constitution compliance requirements.