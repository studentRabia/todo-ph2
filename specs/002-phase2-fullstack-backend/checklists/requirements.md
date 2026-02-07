# Phase-II Full-Stack Requirements Checklist

**Feature:** 002-phase2-fullstack-backend
**Generated:** 2026-01-08
**Spec Version:** 1.0.0

---

## Pre-Implementation Gate

- [ ] Specification reviewed and approved
- [ ] Constitution compliance verified
- [ ] No conflicting requirements identified
- [ ] All acceptance criteria are testable

---

## 1. Backend Setup Requirements

### Project Structure
- [ ] `backend/` directory created
- [ ] `backend/src/` with proper module structure
- [ ] `backend/tests/` directory created
- [ ] `requirements.txt` with all dependencies
- [ ] `.env.example` with required variables documented

### Configuration
- [ ] Environment variables loaded from `.env`
- [ ] DATABASE_URL configured
- [ ] JWT_SECRET configured (min 32 chars)
- [ ] CORS_ORIGINS configured

---

## 2. Database Requirements

### Schema
- [ ] `users` table created with all fields
- [ ] `tasks` table created with all fields
- [ ] Foreign key constraint on tasks.user_id
- [ ] Indexes on users.email and tasks.user_id

### SQLModel Models
- [ ] User model matches schema
- [ ] Task model matches schema
- [ ] UUID primary keys working
- [ ] Timestamps auto-generated

---

## 3. Authentication Requirements

### Registration (POST /api/auth/register)
- [ ] Accepts name, email, password
- [ ] Validates email format
- [ ] Validates password minimum length (8 chars)
- [ ] Hashes password with bcrypt
- [ ] Returns 409 if email exists
- [ ] Returns user + JWT on success (201)

### Login (POST /api/auth/login)
- [ ] Accepts email, password
- [ ] Validates credentials against database
- [ ] Returns 401 for invalid credentials
- [ ] Returns user + JWT on success (200)

### Current User (GET /api/auth/me)
- [ ] Requires valid JWT
- [ ] Returns 401 if no/invalid token
- [ ] Returns current user data (200)

### JWT Implementation
- [ ] HS256 algorithm
- [ ] 24-hour expiration
- [ ] Contains user_id (sub), email, exp, iat
- [ ] Secret from environment variable

---

## 4. Task API Requirements

### List Tasks (GET /api/tasks)
- [ ] Requires authentication
- [ ] Returns only current user's tasks
- [ ] Returns empty array if no tasks
- [ ] Ordered by created_at DESC

### Create Task (POST /api/tasks)
- [ ] Requires authentication
- [ ] Accepts title (required), description (optional)
- [ ] Validates title (1-255 chars)
- [ ] Associates with current user
- [ ] Returns created task (201)

### Get Task (GET /api/tasks/{id})
- [ ] Requires authentication
- [ ] Returns 404 if task not found
- [ ] Returns 403 if task belongs to another user
- [ ] Returns task data (200)

### Update Task (PATCH /api/tasks/{id})
- [ ] Requires authentication
- [ ] All fields optional
- [ ] Returns 404 if task not found
- [ ] Returns 403 if task belongs to another user
- [ ] Updates only provided fields
- [ ] Updates updated_at timestamp
- [ ] Returns updated task (200)

### Delete Task (DELETE /api/tasks/{id})
- [ ] Requires authentication
- [ ] Returns 404 if task not found
- [ ] Returns 403 if task belongs to another user
- [ ] Deletes task from database
- [ ] Returns success message (200)

---

## 5. API Quality Requirements

### Response Contract
- [ ] All success responses: `{ success: true, data: {...} }`
- [ ] All error responses: `{ success: false, error: { code, message } }`
- [ ] Correct HTTP status codes
- [ ] No stack traces in error responses

### Error Codes
- [ ] VALIDATION_ERROR (400)
- [ ] INVALID_CREDENTIALS (401)
- [ ] TOKEN_EXPIRED (401)
- [ ] TOKEN_INVALID (401)
- [ ] UNAUTHORIZED (401)
- [ ] FORBIDDEN (403)
- [ ] NOT_FOUND (404)
- [ ] EMAIL_EXISTS (409)
- [ ] INTERNAL_ERROR (500)

### Documentation
- [ ] Swagger UI accessible at /docs
- [ ] All endpoints documented
- [ ] Request/response schemas visible
- [ ] Authentication requirements shown

---

## 6. Health Check Requirements

- [ ] GET /api/health endpoint exists
- [ ] Returns database connection status
- [ ] Returns API version
- [ ] No authentication required

---

## 7. Security Requirements

### Password Security
- [ ] bcrypt with cost factor 12
- [ ] password_hash never in responses
- [ ] Passwords validated before hashing

### JWT Security
- [ ] Secret minimum 32 characters
- [ ] Token validation on all protected routes
- [ ] Expired tokens rejected
- [ ] Invalid tokens rejected

### Data Isolation
- [ ] All task queries filter by user_id
- [ ] Ownership verified before update/delete
- [ ] No cross-user data leakage

### Input Validation
- [ ] Email format validated
- [ ] String lengths enforced
- [ ] SQL injection prevented (parameterized queries)

---

## 8. Frontend Integration Requirements

### API Client
- [ ] `frontend/lib/api-client.ts` created
- [ ] Base URL from environment variable
- [ ] JWT attached to requests automatically
- [ ] Typed responses (ApiResponse<T>)

### Auth Integration
- [ ] Login form calls POST /api/auth/login
- [ ] Register form calls POST /api/auth/register
- [ ] Token stored after successful auth
- [ ] Redirect to /tasks on success

### Task Integration
- [ ] Dashboard fetches from GET /api/tasks
- [ ] Create task calls POST /api/tasks
- [ ] Update task calls PATCH /api/tasks/{id}
- [ ] Delete task calls DELETE /api/tasks/{id}
- [ ] Toggle completion updates is_completed

### State Management
- [ ] Auth context/provider implemented
- [ ] User state persisted appropriately
- [ ] Logout clears state and token

### Error Handling
- [ ] API errors displayed to user
- [ ] Loading states during API calls
- [ ] Network error handling

---

## 9. Non-Functional Requirements

### Performance
- [ ] API responses < 500ms p95
- [ ] Database queries < 100ms p95
- [ ] Connection pooling configured

### Reliability
- [ ] Graceful error handling
- [ ] Database reconnection on failure
- [ ] Health endpoint for monitoring

---

## 10. Constitution Compliance

- [ ] Spec exists before implementation (I. Spec is Source of Truth)
- [ ] Skills perform actions, agents make decisions (II. Agentic Discipline)
- [ ] Production-ready quality (III. Production Mindset)
- [ ] Stateless services (IV. Stateless Services)
- [ ] User data isolation enforced (V. User Data Isolation)
- [ ] Configurable via environment (VI. Cloud-Native Design)
- [ ] Separation of concerns maintained (VII. Separation of Concerns)
- [ ] No over-engineering (VIII. Phase-Appropriate Complexity)
- [ ] Security by default (X. Security by Default)
- [ ] Global response contract followed (API Standards)
- [ ] Swagger documentation complete (Backend UI)

---

## Post-Implementation Gate

- [ ] All acceptance criteria met
- [ ] Build passes without errors
- [ ] API documentation complete
- [ ] Security review passed
- [ ] Frontend integration tested
- [ ] No console errors in browser
- [ ] Responsive design maintained

---

**Checklist Version:** 1.0.0
**Last Updated:** 2026-01-08
