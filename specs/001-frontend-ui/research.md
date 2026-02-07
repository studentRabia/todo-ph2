# Research: Phase-II Frontend UI

**Feature**: 001-frontend-ui
**Date**: 2026-01-08
**Purpose**: Resolve technical decisions for frontend API integration

---

## Decision 1: State Management Approach

**Question**: How should authentication and application state be managed?

### Options Evaluated

| Option | Pros | Cons |
|--------|------|------|
| React Context | Built-in, no deps, simple for auth | Prop drilling for nested components |
| Zustand | Minimal, fast, good DX | Additional dependency |
| Redux Toolkit | Robust, dev tools, middleware | Overkill for this scope |
| Jotai/Recoil | Atomic, granular updates | Learning curve, newer |

### Decision: React Context for Auth + Component-local State for Tasks

**Rationale**:
- Authentication state is global but changes infrequently (login/logout only)
- Task state is page-specific and benefits from fresh fetches on mount
- No additional dependencies aligns with Phase II simplicity goals
- Matches the existing Phase I frontend patterns

**Implementation**:
- `AuthContext` for user, token, isAuthenticated, login/logout functions
- `useState` + `useEffect` for task fetching in dashboard component
- Custom `useAuth` hook for context consumption

---

## Decision 2: API Client Architecture

**Question**: How should the frontend communicate with the backend API?

### Options Evaluated

| Option | Pros | Cons |
|--------|------|------|
| Native fetch | No deps, modern, built-in | Verbose error handling |
| Axios | Interceptors, transforms | Extra dependency (13KB) |
| SWR/React Query | Caching, revalidation, mutations | Complexity for simple CRUD |
| ky | Fetch wrapper, small | Less known, fewer resources |

### Decision: Native fetch with Custom API Client Wrapper

**Rationale**:
- Minimal dependencies for Phase II
- Full control over auth header attachment
- Simple interceptor-like behavior for 401 handling
- Matches backend OpenAPI contract exactly

**Implementation**:
```typescript
// lib/api.ts - Centralized API client
const apiClient = {
  async request<T>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>>
  async get<T>(endpoint: string): Promise<ApiResponse<T>>
  async post<T>(endpoint: string, body: object): Promise<ApiResponse<T>>
  async patch<T>(endpoint: string, body: object): Promise<ApiResponse<T>>
  async delete<T>(endpoint: string): Promise<ApiResponse<T>>
}
```

---

## Decision 3: Form Handling and Validation

**Question**: How should form state and validation be managed?

### Options Evaluated

| Option | Pros | Cons |
|--------|------|------|
| React Hook Form + Zod | Battle-tested, great DX, schema validation | Two dependencies |
| Formik + Yup | Popular, good ecosystem | Larger bundle, verbose |
| Native forms | Zero deps | Manual validation, more code |
| Conform | Progressive enhancement | Newer, less documented |

### Decision: React Hook Form + Zod (Already in Phase I)

**Rationale**:
- Already installed in Phase I frontend
- Type-safe validation with Zod schemas
- Excellent performance (uncontrolled inputs)
- Matches existing `use-form-validation.ts` hook pattern

**Implementation**:
- Extend existing Zod schemas for API request validation
- Reuse `useFormValidation` hook from Phase I
- Add API error mapping to form field errors

---

## Decision 4: Token Storage Strategy

**Question**: Where should JWT tokens be stored?

### Options Evaluated

| Option | Pros | Cons |
|--------|------|------|
| localStorage | Persistent, simple | XSS vulnerable |
| sessionStorage | Tab-scoped, cleared on close | Lost on tab close |
| Memory (React state) | Most secure | Lost on refresh |
| httpOnly cookie | Secure from JS | Requires backend changes |

### Decision: Memory (React Context) with sessionStorage fallback

**Rationale**:
- Memory storage is XSS-safe (tokens not accessible via JS injection)
- sessionStorage provides persistence within browser tab session
- Balance of security and UX for Phase II
- Backend doesn't need cookie handling changes

**Implementation**:
- Primary: Token stored in AuthContext state
- On login: Also persist to sessionStorage
- On mount: Check sessionStorage, restore to context if valid
- On logout: Clear both memory and sessionStorage

---

## Decision 5: Optimistic Updates Strategy

**Question**: How should UI handle mutations before API confirmation?

### Options Evaluated

| Option | Pros | Cons |
|--------|------|------|
| Wait for API | Simpler, always consistent | Slower perceived UX |
| Optimistic + rollback | Instant feedback | Complexity, potential flicker |
| Optimistic + refresh | Instant + correct state | Extra API call |

### Decision: Optimistic UI with Rollback on Error

**Rationale**:
- Task completion toggle is most frequent action
- 100ms feedback target requires optimistic update
- Rollback provides consistency without extra API calls
- Toast notification informs user of failure

**Implementation**:
1. Cache previous state before mutation
2. Update UI immediately
3. Fire API call
4. On success: No action needed
5. On failure: Restore cached state, show error toast

---

## Decision 6: Error Handling Strategy

**Question**: How should API errors be displayed to users?

### Decision: Centralized Error Handler + Component-level Display

**Rationale**:
- API client handles 401 globally (redirect to login)
- Other errors passed to components for contextual display
- Toast notifications for mutations (create, update, delete)
- Inline errors for form validation

**Error Code Mapping**:
| API Error Code | User-Facing Message |
|----------------|---------------------|
| VALIDATION_ERROR | Display field-specific message |
| INVALID_CREDENTIALS | "Invalid email or password" |
| TOKEN_EXPIRED | "Session expired. Please log in again." |
| UNAUTHORIZED | Redirect to /login |
| NOT_FOUND | "This task no longer exists" |
| EMAIL_EXISTS | "An account with this email already exists" |
| INTERNAL_ERROR | "Something went wrong. Please try again." |

---

## Decision 7: Loading State Strategy

**Question**: How should loading states be displayed?

### Decision: Skeleton Components (From Phase I)

**Rationale**:
- Skeleton loaders already implemented in Phase I
- Provides better UX than spinners (content shape preview)
- Reduces layout shift (CLS metric)
- Consistent with premium UI design goals

**Implementation**:
- Reuse `Skeleton` component from Phase I
- Add `TaskCardSkeleton` for task list loading
- Add `FormSkeleton` for form loading states
- Show skeletons immediately, hide on data arrival

---

## Summary of Technical Decisions

| Decision | Choice | Key Reason |
|----------|--------|------------|
| State Management | React Context + local state | Simplicity, no deps |
| API Client | Native fetch wrapper | Full control, minimal bundle |
| Forms | React Hook Form + Zod | Already installed, type-safe |
| Token Storage | Memory + sessionStorage | Security + persistence |
| Optimistic Updates | Update + rollback | 100ms feedback target |
| Error Handling | Centralized + contextual | Consistent UX |
| Loading States | Skeleton components | Phase I patterns |

---

## Dependencies Required

**From Phase I (already installed)**:
- react-hook-form
- @hookform/resolvers
- zod
- class-variance-authority
- clsx
- tailwind-merge
- lucide-react
- @radix-ui/react-dialog

**New for Phase II**:
- None (using native fetch, React Context)

---

## Next Steps

1. ✅ Research complete
2. → Create data-model.md (UI state types)
3. → Create frontend-api-client.ts (API client contract)
4. → Create quickstart.md (development setup)
5. → Finalize plan.md
