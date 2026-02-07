# Implementation Plan: Phase-II Frontend UI

**Branch**: `001-frontend-ui` | **Date**: 2026-01-08 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-frontend-ui/spec.md`

## Summary

Integrate the existing Phase I premium frontend UI with the Phase II backend API. This phase transforms the mock-data-driven frontend into a fully functional application consuming real API endpoints for authentication and task management. Key deliverables include: API client implementation, authentication context with JWT handling, real data fetching for tasks, optimistic updates for mutations, and comprehensive error/loading state handling.

## Technical Context

**Language/Version**: TypeScript 5.x, Node.js 20+
**Primary Dependencies**: Next.js 14+ (existing), React 18+, Tailwind CSS 3.4+, React Hook Form, Zod
**Storage**: sessionStorage (JWT token persistence), React Context (runtime state)
**Testing**: Jest, React Testing Library (existing from Phase I)
**Target Platform**: Modern browsers (Chrome, Firefox, Safari, Edge - latest 2 versions)
**Project Type**: Web application (frontend integration)
**Performance Goals**: < 2s task list load, < 100ms toggle feedback, < 1s task creation
**Constraints**: Must work with existing Phase I UI components, mobile-first (320px minimum)
**Scale/Scope**: 5 pages, API client, auth context, ~10 integration points

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Compliance | Notes |
|-----------|------------|-------|
| I. Stateless Services | ✅ PASS | JWT-based auth, no server sessions |
| II. User Data Isolation | ✅ PASS | All API calls scoped to authenticated user |
| III. Cloud-Native Design | ✅ PASS | Environment-based API URL configuration |
| IV. Separation of Concerns | ✅ PASS | API client, auth context, UI components separated |
| V. Phase-Appropriate Complexity | ✅ PASS | Native fetch, React Context - no extra libs |
| VI. Test-First Development | ✅ PASS | Tests for API client and auth flow |
| VII. Security by Default | ✅ PASS | Memory + sessionStorage for tokens, no XSS exposure |

**Gate Status**: PASSED - No violations requiring justification

## Project Structure

### Documentation (this feature)

```text
specs/001-frontend-ui/
├── plan.md              # This file
├── research.md          # Phase 0 output - technical decisions
├── data-model.md        # Phase 1 output - state models and types
├── quickstart.md        # Phase 1 output - setup guide
├── contracts/           # Phase 1 output
│   └── frontend-api-client.ts  # API client interface and types
└── tasks.md             # Phase 2 output (/sp.tasks command)
```

### Source Code (repository root)

```text
frontend/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   │   └── page.tsx          # Login page (existing, update for API)
│   │   ├── signup/
│   │   │   └── page.tsx          # Signup page (existing, update for API)
│   │   └── layout.tsx            # Auth layout (existing)
│   ├── (dashboard)/
│   │   ├── tasks/
│   │   │   └── page.tsx          # Dashboard (existing, update for API)
│   │   ├── profile/
│   │   │   └── page.tsx          # Profile page (NEW)
│   │   └── layout.tsx            # Dashboard layout (existing, add auth guard)
│   ├── not-found.tsx             # 404 page (NEW)
│   ├── layout.tsx                # Root layout (update with AuthProvider)
│   ├── page.tsx                  # Home redirect (existing)
│   └── globals.css               # Global styles (existing)
├── components/
│   ├── ui/                       # Base UI (existing from Phase I)
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   ├── skeleton.tsx
│   │   ├── dialog.tsx
│   │   └── toast.tsx             # NEW - notification toasts
│   ├── forms/
│   │   ├── login-form.tsx        # Update for API integration
│   │   ├── register-form.tsx     # Update for API integration
│   │   └── task-form.tsx         # NEW - create/edit task form
│   ├── tasks/
│   │   ├── task-card.tsx         # Update for API mutations
│   │   ├── task-list.tsx         # Update for API fetching
│   │   ├── empty-state.tsx       # Existing
│   │   └── filter-bar.tsx        # NEW - filter/sort controls
│   └── layout/
│       ├── header.tsx            # Update with user menu, logout
│       └── auth-guard.tsx        # NEW - route protection
├── contexts/
│   └── auth-context.tsx          # NEW - auth state provider
├── lib/
│   ├── api.ts                    # NEW - API client implementation
│   ├── validations.ts            # NEW - Zod schemas for API
│   ├── utils.ts                  # Existing
│   └── design-tokens.ts          # Existing
├── hooks/
│   ├── use-auth.ts               # NEW - auth context consumer hook
│   ├── use-tasks.ts              # NEW - task fetching hook
│   └── use-form-validation.ts    # Existing
├── types/
│   └── index.ts                  # Update with API types
├── .env.local                    # NEW - environment config
├── tailwind.config.ts            # Existing
├── next.config.js                # Existing
├── package.json                  # Existing
└── tsconfig.json                 # Existing
```

**Structure Decision**: Building on existing Phase I frontend structure. Adding API client layer, auth context, and updating existing components for real API integration.

## Implementation Phases

### Phase 1: API Client & Auth Foundation

**Goal**: Establish API communication layer and authentication state management

**Files to Create/Update**:
- `lib/api.ts` - API client with fetch wrapper
- `lib/validations.ts` - Zod schemas
- `types/index.ts` - API types
- `contexts/auth-context.tsx` - Auth provider
- `hooks/use-auth.ts` - Auth consumer hook
- `app/layout.tsx` - Wrap with AuthProvider

**Dependencies**: None (uses native fetch, existing React)

### Phase 2: Authentication UI Integration

**Goal**: Connect login/signup forms to real API

**Files to Update**:
- `components/forms/login-form.tsx`
- `components/forms/register-form.tsx`
- `app/(auth)/login/page.tsx`
- `app/(auth)/signup/page.tsx`

**Dependencies**: Phase 1 complete

### Phase 3: Protected Routes & Dashboard

**Goal**: Implement route protection and task fetching

**Files to Create/Update**:
- `components/layout/auth-guard.tsx` - NEW
- `hooks/use-tasks.ts` - NEW
- `app/(dashboard)/layout.tsx` - Add auth guard
- `app/(dashboard)/tasks/page.tsx` - Real data fetching

**Dependencies**: Phase 2 complete

### Phase 4: Task CRUD Operations

**Goal**: Implement create, update, delete with optimistic updates

**Files to Create/Update**:
- `components/forms/task-form.tsx` - NEW
- `components/tasks/task-card.tsx` - Add mutations
- `components/tasks/task-list.tsx` - Add mutations
- `components/ui/toast.tsx` - NEW

**Dependencies**: Phase 3 complete

### Phase 5: Filtering, Sorting & Polish

**Goal**: Add filtering/sorting, profile page, error page

**Files to Create/Update**:
- `components/tasks/filter-bar.tsx` - NEW
- `app/(dashboard)/profile/page.tsx` - NEW
- `app/not-found.tsx` - NEW
- `components/layout/header.tsx` - Update with user menu

**Dependencies**: Phase 4 complete

## API Integration Points

| User Action | Component | API Endpoint | Method |
|-------------|-----------|--------------|--------|
| Register | RegisterForm | `/api/auth/register` | POST |
| Login | LoginForm | `/api/auth/login` | POST |
| Get Profile | ProfilePage | `/api/auth/me` | GET |
| List Tasks | TaskList | `/api/tasks` | GET |
| Create Task | TaskForm | `/api/tasks` | POST |
| Update Task | TaskCard | `/api/tasks/{id}` | PATCH |
| Toggle Complete | TaskCard | `/api/tasks/{id}` | PATCH |
| Delete Task | TaskCard | `/api/tasks/{id}` | DELETE |

## Error Handling Strategy

| Error Code | UI Response |
|------------|-------------|
| 401 (any) | Clear auth, redirect to /login |
| 400 VALIDATION_ERROR | Show inline field errors |
| 409 EMAIL_EXISTS | Show "Email already exists" message |
| 404 NOT_FOUND | Show toast "Task no longer exists", remove from list |
| 500 INTERNAL_ERROR | Show toast "Something went wrong" |
| Network Error | Show toast "Unable to connect", offer retry |

## State Management Summary

| State | Storage | Scope |
|-------|---------|-------|
| User & Token | AuthContext + sessionStorage | Global |
| Tasks Array | useState | Dashboard page |
| Filter/Sort | useState | Dashboard page |
| Form Data | React Hook Form | Form component |
| Loading States | useState | Each component |
| Error States | useState | Each component |

## Complexity Tracking

> No violations - Constitution Check passed without exceptions.

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| (none) | N/A | N/A |

---

## Generated Artifacts

| Artifact | Path | Status |
|----------|------|--------|
| Research | [research.md](./research.md) | ✅ Complete |
| Data Model | [data-model.md](./data-model.md) | ✅ Complete |
| API Contract | [contracts/frontend-api-client.ts](./contracts/frontend-api-client.ts) | ✅ Complete |
| Quickstart | [quickstart.md](./quickstart.md) | ✅ Complete |
| Tasks | tasks.md | ⏳ Run `/sp.tasks` |

---

## Next Steps

1. ✅ Plan complete
2. → Run `/sp.tasks` to generate implementation tasks
3. → Begin implementation with Phase 1 (API Client)
4. → Follow task sequence for incremental delivery
