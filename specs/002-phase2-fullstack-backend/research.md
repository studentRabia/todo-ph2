# Research Document: Phase-II Full-Stack Backend

**Feature:** 002-phase2-fullstack-backend
**Date:** 2026-01-08
**Status:** Complete

---

## Research Summary

All technical decisions have been made based on the feature specification and constitution requirements. No NEEDS CLARIFICATION items were identified. This document consolidates research findings for key implementation decisions.

---

## 1. FastAPI Project Structure

### Decision
Use a layered architecture with clear separation: `api/` (HTTP), `services/` (business logic), `models/` (data), `schemas/` (validation).

### Rationale
- Aligns with Constitution Principle VII (Separation of Concerns)
- Services remain testable without HTTP layer
- Models are pure data definitions
- Schemas handle request/response validation separately from persistence models

### Alternatives Considered
1. **Flat structure (all in main.py)**: Rejected - doesn't scale, violates separation of concerns
2. **Domain-driven folders**: Rejected - overkill for 2 entities, adds unnecessary complexity
3. **Repository pattern**: Rejected - SQLModel already provides clean ORM abstraction

---

## 2. SQLModel vs SQLAlchemy

### Decision
Use SQLModel for all database models.

### Rationale
- Combines SQLAlchemy + Pydantic in single class definition
- Reduces code duplication (no separate ORM model and Pydantic schema)
- Native FastAPI integration
- Type hints work seamlessly
- Constitution specifies SQLModel ORM

### Alternatives Considered
1. **Pure SQLAlchemy + Pydantic**: Rejected - requires duplicate model definitions
2. **Tortoise ORM**: Rejected - less mature, smaller community
3. **Raw SQL**: Rejected - loses type safety, more error-prone

---

## 3. JWT Implementation

### Decision
Use `python-jose` with HS256 algorithm, 24-hour expiration.

### Rationale
- HS256 is sufficient for single-server deployment
- 24-hour expiration balances security and UX
- python-jose is well-maintained and FastAPI-compatible
- JWT payload includes: sub (user_id), email, exp, iat

### Alternatives Considered
1. **RS256 (asymmetric)**: Rejected - overkill for single backend, adds key management complexity
2. **Shorter expiration (1 hour)**: Rejected - requires refresh tokens, adds complexity
3. **PyJWT**: Viable alternative, but python-jose has better async support

### Best Practices Applied
- Secret key minimum 32 characters (from environment)
- Include `iat` (issued at) for token age tracking
- Validate expiration on every protected request
- Never store sensitive data in JWT payload

---

## 4. Password Hashing

### Decision
Use `passlib` with bcrypt, cost factor 12.

### Rationale
- bcrypt is industry standard for password hashing
- Cost factor 12 provides ~300ms hash time (good balance)
- passlib provides clean API with automatic salt handling
- Constitution requires bcrypt specifically

### Alternatives Considered
1. **Argon2**: More modern but bcrypt is spec requirement
2. **scrypt**: Good alternative but less common in Python ecosystem
3. **SHA-256 with salt**: Rejected - not designed for passwords, too fast

### Best Practices Applied
- Never store plaintext passwords
- Never log passwords (even hashed)
- Use constant-time comparison for verification
- Salt is automatically handled by bcrypt

---

## 5. Database Connection Management

### Decision
Use SQLModel async engine with connection pooling via asyncpg.

### Rationale
- Async required for FastAPI performance benefits
- Neon PostgreSQL supports standard PostgreSQL connections
- Connection pooling prevents connection exhaustion
- SQLModel's async support is production-ready

### Configuration
```python
# Recommended pool settings for Neon
pool_size=5          # Neon free tier limit
max_overflow=10      # Burst capacity
pool_timeout=30      # Wait time for connection
pool_recycle=1800    # Recycle connections every 30 min
```

### Alternatives Considered
1. **Sync connections**: Rejected - loses FastAPI async benefits
2. **No pooling**: Rejected - Neon connections are limited
3. **External pooler (PgBouncer)**: Rejected - adds infrastructure complexity

---

## 6. Error Handling Strategy

### Decision
Use custom exception classes with FastAPI exception handlers.

### Rationale
- Enables consistent error response format (Constitution API Standards)
- Separates error definition from HTTP handling
- Allows different error codes for same HTTP status
- Human-friendly messages configurable per error type

### Implementation Pattern
```python
class AppException(Exception):
    def __init__(self, code: str, message: str, status_code: int = 400):
        self.code = code
        self.message = message
        self.status_code = status_code

@app.exception_handler(AppException)
async def app_exception_handler(request, exc):
    return JSONResponse(
        status_code=exc.status_code,
        content={"success": False, "error": {"code": exc.code, "message": exc.message}}
    )
```

### Alternatives Considered
1. **HTTPException only**: Rejected - limited error code customization
2. **Return error dict directly**: Rejected - inconsistent, error-prone
3. **Third-party error handling library**: Rejected - unnecessary dependency

---

## 7. Frontend API Integration

### Decision
Create `api-client.ts` fetch wrapper with automatic JWT attachment.

### Rationale
- Centralizes API configuration
- Automatic token attachment reduces boilerplate
- Typed responses via generics
- Easy to add retry logic, logging, etc.

### Implementation Pattern
```typescript
async function apiFetch<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
  const token = getToken(); // From auth context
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

### Alternatives Considered
1. **Axios**: Rejected - adds dependency, fetch is sufficient
2. **SWR/React Query**: Deferred - good for caching but adds complexity
3. **Direct fetch calls**: Rejected - duplicates token logic everywhere

---

## 8. Auth State Management

### Decision
Use React Context for auth state with in-memory token storage.

### Rationale
- Simple and sufficient for single-page app
- No external state library needed
- Token in memory is more secure than localStorage
- Context provides global access to auth state

### Alternatives Considered
1. **localStorage**: Rejected - XSS vulnerable
2. **Redux/Zustand**: Rejected - overkill for auth-only state
3. **HTTP-only cookies**: Rejected - requires backend session handling, violates stateless principle

### Trade-offs
- Token lost on page refresh (user must re-login)
- Acceptable for hackathon demo; sessionStorage could be used if persistence needed

---

## 9. CORS Configuration

### Decision
Configure CORS middleware with explicit origin whitelist.

### Rationale
- Required for cross-origin requests (frontend on 3000, backend on 8000)
- Explicit origins more secure than wildcard
- Credentials enabled for Authorization header

### Configuration
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # From env in production
    allow_credentials=True,
    allow_methods=["GET", "POST", "PATCH", "DELETE"],
    allow_headers=["Authorization", "Content-Type"],
)
```

### Alternatives Considered
1. **Wildcard (*)**: Rejected - security risk, doesn't work with credentials
2. **Proxy through Next.js**: Rejected - adds complexity, hides real API URL
3. **No CORS (same-origin deployment)**: Future option for production

---

## 10. OpenAPI Documentation

### Decision
Use FastAPI's automatic OpenAPI generation with custom tags and descriptions.

### Rationale
- Zero-config Swagger UI at /docs
- Constitution requires clean, grouped, documented endpoints
- Automatic schema generation from Pydantic models
- ReDoc alternative available at /redoc

### Best Practices Applied
- Group endpoints by resource using `tags`
- Add `summary` and `description` to each endpoint
- Document authentication requirements
- Show example request/response bodies
- Use semantic operation IDs

---

## Conclusion

All research items have been resolved. No blockers identified. Ready to proceed to Phase 1 (Design & Contracts).

**Key Technology Stack:**
- Backend: FastAPI + SQLModel + python-jose + passlib + asyncpg
- Database: Neon Serverless PostgreSQL
- Frontend: Next.js 14 (existing) + React Context + fetch API
- Auth: JWT (HS256, 24h expiry) with bcrypt password hashing
