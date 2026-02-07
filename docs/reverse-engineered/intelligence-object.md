# Todo Application Reusable Intelligence

**Version**: 1.0 (Extracted from Codebase Analysis)
**Date**: 2026-01-09

## Overview

This document captures the reusable intelligence from analyzing the Todo application frontend and backend specification - patterns, decisions, and expertise worth preserving and applying to future projects.

---

## Extracted Skills

### Skill 1: Next.js App Router Architecture for Full-Stack Applications

**Persona**: You are a frontend architect designing a modern full-stack application with Next.js on the frontend and a REST API backend.

**Questions to ask before implementing the architecture**:
- What routing strategy best serves the application's user flows?
- How should authentication states be managed across different routes?
- Where should the boundary be between frontend and backend responsibilities?
- How can we ensure optimal performance and SEO while maintaining security?

**Principles**:
- **Route-based organization**: Group related functionality in nested directories
- **Shared layouts**: Use layout.tsx files to share UI elements across routes
- **Authentication boundary**: Separate routes for auth vs protected areas
- **Client-server separation**: Clear API contracts between frontend and backend
- **Progressive enhancement**: Start with server-rendered content, enhance with client-side features

**Implementation Pattern** (observed in frontend codebase):
```typescript
// Directory structure pattern:
// frontend/app/
// ├── (auth)/          // Authentication routes
// │   ├── login/
// │   └── register/
// ├── (dashboard)/     // Protected routes
// │   └── tasks/
// └── globals.css      // Global styles

// Layout pattern:
// app/layout.tsx
import { AuthProvider } from '@/components/auth-provider'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}

// Route grouping:
// app/(dashboard)/layout.tsx
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <main className="flex-1 p-6">
        {children}
      </main>
    </div>
  )
}
```

**When to apply**:
- New full-stack applications requiring authentication
- Applications with both public and protected sections
- Projects where SEO and performance are important

**Contraindications**:
- Pure client-side applications
- Applications without authentication requirements
- Legacy systems where migration cost is too high

---

### Skill 2: JWT-Based Authentication with Better Auth Integration

**Persona**: You are a backend engineer implementing secure JWT-based authentication that integrates with a frontend authentication system.

**Questions to ask before implementing JWT authentication**:
- How will tokens be validated on the backend?
- What user identity information needs to be extracted from tokens?
- How should token expiration be handled?
- What security measures prevent token manipulation?
- How do we ensure user isolation between different users?

**Principles**:
- **Token validation**: Always validate JWT signature using shared secret
- **User isolation**: Extract user_id from JWT, not from request parameters
- **Path parameter ignores**: Never trust URL parameters over JWT claims
- **Consistent error responses**: Standardized error formats for auth failures
- **Security first**: Default to deny access if token validation fails

**Implementation Pattern** (specified for backend):
```python
# JWT validation pattern (to be implemented):
from fastapi import HTTPException, Security
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import JWTError, jwt
from typing import Dict, Any

security = HTTPBearer()

def verify_jwt_token(credentials: HTTPAuthorizationCredentials = Security(security)) -> Dict[str, Any]:
    """Verify JWT token and extract user information"""
    token = credentials.credentials

    try:
        # Decode token using BETTER_AUTH_SECRET
        payload = jwt.decode(token, BETTER_AUTH_SECRET, algorithms=["HS256"])

        # Extract user information
        user_id = payload.get("userId")
        if not user_id:
            raise HTTPException(status_code=401, detail="Invalid token: missing user_id")

        return {"user_id": user_id, "email": payload.get("email")}

    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")
    except Exception:
        raise HTTPException(status_code=401, detail="Token validation failed")

# Usage in endpoint:
@router.get("/api/{user_id}/tasks")
async def get_tasks(user_id: str, current_user: dict = Security(verify_jwt_token)):
    # Always use current_user["user_id"], not the path parameter user_id
    if current_user["user_id"] != user_id:
        raise HTTPException(status_code=403, detail="Access forbidden: user mismatch")

    # Proceed with operation using current_user["user_id"]
    tasks = await task_repository.get_tasks_by_user(current_user["user_id"])
    return tasks
```

**When to apply**:
- Full-stack applications with frontend authentication
- Multi-tenant systems requiring user isolation
- Applications where session state should be maintained client-side
- Systems with mobile app integration

**Contraindications**:
- Internal service-to-service communication (consider other auth methods)
- Applications with complex session management requirements
- Systems where token revocation is critical

---

### Skill 3: Task Management Domain Implementation

**Persona**: You are a backend engineer implementing a task management system with proper data isolation and state management.

**Questions to ask before implementing task management**:
- What are the core attributes of a task entity?
- How should tasks be organized and filtered?
- What validation rules apply to task data?
- How do we ensure data integrity and user isolation?
- What state transitions are allowed for tasks?

**Principles**:
- **Data validation**: Validate title length (1-200 chars), description length (max 1000 chars)
- **User ownership**: All tasks must be associated with an authenticated user
- **State management**: Clear completion status with toggle functionality
- **Query optimization**: Index on user_id and completion status for performance
- **Atomic operations**: Ensure state transitions are consistent

**Implementation Pattern** (specified for backend):
```python
# Task model pattern (to be implemented):
from sqlmodel import SQLModel, Field, create_engine
from datetime import datetime
from typing import Optional

class Task(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: str = Field(index=True)  # Foreign reference to Better Auth user
    title: str = Field(min_length=1, max_length=200)
    description: Optional[str] = Field(default=None, max_length=1000)
    completed: bool = Field(default=False)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

# Repository pattern:
class TaskRepository:
    async def get_tasks_by_user(self, user_id: str, status: Optional[str] = None):
        """Get all tasks for a user, optionally filtered by status"""
        query = select(Task).where(Task.user_id == user_id)
        if status:
            if status == "completed":
                query = query.where(Task.completed == True)
            elif status == "pending":
                query = query.where(Task.completed == False)
        return await session.exec(query).all()

    async def toggle_completion(self, task_id: int, user_id: str):
        """Toggle the completion status of a task"""
        task = await self.get_by_id_and_user(task_id, user_id)
        if not task:
            raise HTTPException(status_code=404, detail="Task not found")

        task.completed = not task.completed
        task.updated_at = datetime.utcnow()
        session.add(task)
        await session.commit()
        await session.refresh(task)
        return task
```

**When to apply**:
- Task management applications
- Todo list systems
- Project management tools
- Any application requiring user-specific item tracking

---

### Skill 4: Secure API Design with User Isolation

**Persona**: You are a security-focused backend engineer designing APIs that prevent cross-user data access.

**Questions to ask before implementing secure APIs**:
- How do we ensure users can only access their own data?
- What happens when URL parameters conflict with authenticated user?
- How do we handle authentication failures consistently?
- What error codes provide security without information leakage?

**Principles**:
- **JWT-first approach**: Always prioritize JWT user_id over URL parameters
- **Default deny**: Reject requests that don't pass authentication
- **Consistent responses**: Don't distinguish between "not found" and "access denied"
- **Audit trails**: Log security-relevant events
- **Input validation**: Validate all inputs regardless of authentication status

**Implementation Pattern** (specified for backend):
```python
# Security middleware pattern (to be implemented):
from fastapi import Request, HTTPException
from functools import wraps

def secure_endpoint(f):
    """Decorator to enforce JWT validation and user isolation"""
    @wraps(f)
    async def decorated_function(*args, **kwargs):
        # Verify JWT and get user identity
        current_user = kwargs.get('current_user')
        if not current_user:
            raise HTTPException(status_code=401, detail="Authentication required")

        # Get URL user_id parameter
        url_user_id = kwargs.get('user_id')
        jwt_user_id = current_user['user_id']

        # Always use JWT user_id, ignore URL parameter for data access
        # The URL parameter is just for routing context
        effective_user_id = jwt_user_id

        # Update kwargs to use verified user_id
        kwargs['effective_user_id'] = effective_user_id

        return await f(*args, **kwargs)
    return decorated_function

# Example secure endpoint:
@router.get("/api/{user_id}/tasks")
@secure_endpoint
async def get_user_tasks(
    user_id: str,  # URL parameter (contextual)
    current_user: dict = Security(verify_jwt_token),
    effective_user_id: str = Depends(get_effective_user_id)  # From decorator
):
    # Use effective_user_id (from JWT) rather than user_id (from URL)
    tasks = await task_service.get_tasks_by_user(effective_user_id)
    return {"tasks": tasks}
```

**When to apply**:
- Multi-user applications
- Systems with data privacy requirements
- Applications handling sensitive information
- Any system where user isolation is critical

---

## Architecture Decision Records (Inferred)

### ADR-001: Choice of Next.js App Router over Traditional SPA Frameworks

**Status**: Accepted (evident from implementation)

**Context**:
The system requires:
- SEO-friendly content for better discoverability
- Fast initial page loads
- Server-side rendering for performance
- Component-based architecture for maintainability

**Decision**: Use Next.js App Router as the frontend framework

**Rationale** (evident from codebase):
1. **Evidence 1**: Directory-based routing structure in `app/` directory
   - Location: `frontend/app/(auth)/` and `frontend/app/(dashboard)/`
   - Pattern: Grouped routes with shared layouts

2. **Evidence 2**: Server-side rendering capabilities
   - Location: `frontend/app/layout.tsx` and `frontend/app/page.tsx`
   - Pattern: Server components by default with client component opt-in

3. **Evidence 3**: Integration with modern tooling
   - Location: `package.json`, `tailwind.config.ts`, `tsconfig.json`
   - Pattern: TypeScript, Tailwind CSS, and shadcn/ui integration

**Consequences**:

**Positive**:
- Improved SEO through server-side rendering
- Better performance with automatic code splitting
- Built-in routing with nested layouts
- Strong TypeScript support
- Rich ecosystem of libraries and tools

**Negative**:
- Larger bundle sizes compared to minimal SPAs
- More complex mental model for developers
- Potential server-side dependencies for rendering

**Alternatives Considered** (evident from implementation):

**Traditional React SPA**:
- **Rejected because**: Would require additional setup for routing, SSR, and SEO
- **Evidence**: App Router pattern clearly chosen over Create React App setup

**Other frameworks**:
- **Nuxt.js**: Would require switching to Vue ecosystem
- **SvelteKit**: Would require learning Svelte

---

### ADR-002: Better Auth Integration for Authentication

**Status**: Accepted (evident from implementation)

**Context**:
The system needs:
- Secure user authentication and session management
- JWT token generation for backend API communication
- Integration with modern React frameworks
- Minimal self-maintained authentication code

**Decision**: Use Better Auth for authentication management

**Rationale** (evident from frontend codebase):
1. **Evidence 1**: Form components designed for Better Auth integration
   - Location: `frontend/components/forms/login-form.tsx`, `frontend/components/forms/register-form.tsx`
   - Pattern: Direct integration with Better Auth client methods

2. **Evidence 2**: Component structure supporting authentication context
   - Location: `frontend/components/auth-provider.tsx` (implied structure)
   - Pattern: Context provider pattern for authentication state

3. **Evidence 3**: API design anticipating JWT tokens
   - Location: Backend specification in `specs/001-todo-backend-auth/`
   - Pattern: JWT validation and user isolation requirements

**Consequences**:

**Positive**:
- Reduced authentication implementation complexity
- Standardized JWT token format
- Secure session management
- Built-in password reset and verification flows

**Negative**:
- Dependency on external authentication service
- Less control over authentication flow details
- Potential vendor lock-in to Better Auth ecosystem

**Mitigation Strategies** (implied):
- API contracts designed to work with JWT tokens
- Clear separation between authentication and business logic
- Standardized error handling for auth failures

---

## Code Patterns & Conventions

### Pattern 1: Component Organization by Feature

**Observed in**: `frontend/components/` directory structure

**Structure**:
```
components/
├── forms/          # Authentication forms
├── layout/         # Layout components
├── tasks/          # Task-specific components
└── ui/             # Reusable UI primitives
```

**Benefits**:
- Clear separation of concerns
- Easy to locate related components
- Consistent import patterns
- Scalable organization as application grows

**When to apply**: All React/Next.js projects with multiple components

---

### Pattern 2: UI Component Reusability with shadcn/ui

**Observed in**: `frontend/components/ui/` directory

**Structure**:
```typescript
// Reusable UI components following design system
export { Button } from './button'
export { Card, CardHeader, CardTitle, CardContent } from './card'
export { Input } from './input'
export { Dialog, DialogContent, DialogTrigger } from './dialog'
```

**Benefits**:
- Consistent design language across application
- Reduced CSS development time
- Professional-looking UI components out of the box
- Easy customization through props

**When to apply**: All applications requiring consistent UI

---

## Lessons Learned

### What Worked Well

1. **Clear separation of frontend and backend concerns**
   - Frontend handles presentation and user experience
   - Backend will handle business logic and data persistence
   - API contract clearly defined for integration
   - **Benefit**: Teams can work independently on different layers

2. **Modern tooling stack**
   - Next.js App Router for routing
   - TypeScript for type safety
   - Tailwind CSS for styling
   - **Benefit**: Improved developer experience and code quality

3. **Component-based architecture**
   - Reusable UI components
   - Clear separation between generic UI and domain-specific components
   - **Benefit**: Faster development and easier maintenance

### What Could Be Improved

1. **Missing backend implementation**
   - Frontend exists but no backend services
   - **Impact**: Application cannot function without backend
   - **Recommendation**: Implement FastAPI backend as specified

2. **Limited testing strategy**
   - No visible test files in the codebase
   - **Impact**: Risk of bugs and regressions
   - **Recommendation**: Implement comprehensive testing strategy

3. **Missing error handling patterns**
   - Limited evidence of centralized error handling
   - **Impact**: Inconsistent user experience during failures
   - **Recommendation**: Implement global error handling

### What to Avoid in Future Projects

1. **Incomplete architecture implementation**
   - Starting with frontend but not planning backend implementation timeline
   - **Why bad**: Creates non-functional application
   - **Alternative**: Plan full-stack implementation from the start

2. **Insufficient security consideration in API design**
   - Need to ensure user isolation is properly enforced
   - **Why bad**: Could lead to data breaches
   - **Alternative**: Design security measures upfront

3. **Missing observability**
   - No evidence of logging or monitoring setup
   - **Why bad**: Difficult to debug production issues
   - **Alternative**: Include observability in initial architecture

---

## Reusability Assessment

### Components Reusable As-Is

1. **Frontend component architecture** → Applicable to other Next.js projects
2. **UI component library approach** → Pattern reusable with shadcn/ui
3. **Authentication form patterns** → Adaptable to other auth systems
4. **Task management UI patterns** → Applicable to other CRUD applications

### Patterns Worth Generalizing

1. **Next.js App Router organization** → Create template for new projects
2. **Component grouping by feature** → Standard approach for any React project
3. **JWT-based authentication flow** → Pattern for secure API communication
4. **User isolation patterns** → Security approach for multi-user systems

### Domain-Specific (Not Reusable)

1. **Task-specific business logic** → Specific to todo application
2. **Specific UI layouts** → May need adaptation for different applications
3. **Better Auth integration details** → Specific to chosen auth provider