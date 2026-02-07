# Implementation Plan: Phase-II Full-Stack Backend

**Branch**: `002-phase2-fullstack-backend` | **Date**: 2026-01-08 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/002-phase2-fullstack-backend/spec.md`

## Summary

Build a production-ready FastAPI backend with JWT authentication and PostgreSQL persistence, then integrate the existing premium Next.js frontend to consume real APIs. The backend implements user registration/login, task CRUD operations with user isolation, and follows the global response contract.

## Technical Context

**Language/Version**: Python 3.11+ (Backend), TypeScript 5.x (Frontend)
**Primary Dependencies**:
- Backend: FastAPI, SQLModel, Pydantic, python-jose (JWT), passlib (bcrypt), asyncpg
- Frontend: Next.js 14+, React 18, Tailwind CSS, Zod (already implemented)
**Storage**: Neon Serverless PostgreSQL
**Testing**: pytest (Backend), Jest/Vitest (Frontend - optional for Phase II)
**Target Platform**: Linux server (containerized), Browser (frontend)
**Project Type**: web (monorepo with frontend/ and backend/)
**Performance Goals**: API responses < 500ms p95, Database queries < 100ms p95
**Constraints**: Stateless API, JWT-only auth (no sessions), User data isolation enforced
**Scale/Scope**: Single-user demo scale, 2 entities (User, Task), 10 API endpoints

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Evidence |
|-----------|--------|----------|
| I. Spec is Source of Truth | ✅ PASS | Comprehensive spec.md created with all requirements |
| II. Agentic Discipline | ✅ PASS | Agent responsibilities defined in spec Section 9 |
| III. Production Mindset | ✅ PASS | No placeholders; production-quality targets defined |
| IV. Stateless Services | ✅ PASS | JWT-only auth, no server sessions |
| V. User Data Isolation | ✅ PASS | All queries scoped by user_id, ownership verification |
| VI. Cloud-Native Design | ✅ PASS | Env vars for config, containerizable design |
| VII. Separation of Concerns | ✅ PASS | API/Service/Model layers clearly separated |
| VIII. Phase-Appropriate Complexity | ✅ PASS | Simple 2-entity model, no over-engineering |
| IX. Test-First Development | ⚠️ DEFER | Tests optional for hackathon, will add if time permits |
| X. Security by Default | ✅ PASS | bcrypt hashing, JWT expiry, input validation |

**API Standards Compliance:**
- REST Integrity: ✅ Proper HTTP verbs, resource-based URLs
- Response Contract: ✅ Global success/error format defined
- Error UX: ✅ Human-friendly error messages, no stack traces

**Backend UI Compliance:**
- Swagger/OpenAPI: ✅ Clean, grouped, documented endpoints planned

## Project Structure

### Documentation (this feature)

```text
specs/002-phase2-fullstack-backend/
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output (/sp.plan command)
├── data-model.md        # Phase 1 output (/sp.plan command)
├── quickstart.md        # Phase 1 output (/sp.plan command)
├── contracts/           # Phase 1 output (/sp.plan command)
│   └── api-openapi.yaml # OpenAPI 3.0 specification
└── tasks.md             # Phase 2 output (/sp.tasks command - NOT created by /sp.plan)
```

### Source Code (repository root)

```text
backend/
├── src/
│   ├── __init__.py
│   ├── main.py              # FastAPI app entry point
│   ├── config.py            # Environment configuration (Pydantic Settings)
│   ├── database.py          # SQLModel async engine setup
│   ├── models/
│   │   ├── __init__.py
│   │   ├── user.py          # User SQLModel
│   │   └── task.py          # Task SQLModel
│   ├── schemas/
│   │   ├── __init__.py
│   │   ├── auth.py          # Auth request/response Pydantic models
│   │   ├── task.py          # Task request/response Pydantic models
│   │   └── common.py        # ApiResponse wrapper
│   ├── services/
│   │   ├── __init__.py
│   │   ├── auth.py          # AuthService (register, login, verify)
│   │   ├── task.py          # TaskService (CRUD with user isolation)
│   │   └── jwt.py           # JWTService (encode, decode, validate)
│   ├── api/
│   │   ├── __init__.py
│   │   ├── router.py        # Main router aggregating sub-routers
│   │   ├── auth.py          # /api/auth/* endpoints
│   │   ├── tasks.py         # /api/tasks/* endpoints
│   │   └── health.py        # /api/health endpoint
│   └── middleware/
│       ├── __init__.py
│       └── auth.py          # JWT dependency injection
├── tests/
│   ├── __init__.py
│   ├── conftest.py          # Pytest fixtures (test DB, test client)
│   ├── test_auth.py         # Auth endpoint tests
│   └── test_tasks.py        # Task endpoint tests
├── requirements.txt
├── .env.example
└── README.md

frontend/                    # Already implemented in Phase I
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── (auth)/
│   │   ├── layout.tsx
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   └── (dashboard)/
│       ├── layout.tsx
│       └── tasks/page.tsx
├── components/
│   ├── ui/                  # Button, Input, Card, Skeleton, Dialog
│   ├── forms/               # LoginForm, RegisterForm
│   ├── tasks/               # TaskCard, TaskList, EmptyState
│   └── layout/              # Header
├── lib/
│   ├── utils.ts
│   ├── mock-data.ts         # To be replaced with API client
│   ├── api-client.ts        # NEW: API fetch wrapper
│   └── design-tokens.ts
├── hooks/
│   └── use-form-validation.ts
├── contexts/
│   └── auth-context.tsx     # NEW: Auth state management
└── types/
    └── index.ts
```

**Structure Decision**: Web application monorepo with separate `backend/` and `frontend/` directories. Frontend already exists from Phase I; backend to be created. Constitution-compliant monorepo structure.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| IX. Test-First (DEFER) | Hackathon time constraints | Tests can be added post-demo; core functionality prioritized |

No other complexity violations. Design follows YAGNI principle.
