# Feature Specification: Todo Backend with Authentication

**Feature Branch**: `001-todo-backend-auth`
**Created**: 2026-01-09
**Status**: Draft
**Input**: User description: "Project Context: This project is Hackathon Phase II: Todo Full-Stack Web Application. Frontend (Next.js App Router + Better Auth) is already completed. Now specify a production-grade BACKEND ONLY, fully aligned with the constitution and hackathon requirements. Constitution Compliance (NON-NEGOTIABLE): - Spec-driven development only - No manual coding assumptions - Clear separation of responsibilities - Security-first architecture - Professional, judge-level clarity - Backend must strictly enforce JWT authentication and user isolation - Backend must never trust frontend user_id blindly"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Create and Manage Personal Tasks (Priority: P1)

A registered user wants to create, view, update, and delete their personal tasks through the backend API. The user authenticates via JWT token issued by Better Auth and interacts with their own tasks exclusively.

**Why this priority**: This is the core functionality that enables the entire todo application to function. Without secure task management, the application has no value.

**Independent Test**: Can be fully tested by authenticating a user, creating tasks, listing tasks, updating them, and deleting them. The system should properly isolate user data and reject unauthorized access attempts.

**Acceptance Scenarios**:

1. **Given** user is authenticated with valid JWT, **When** user creates a new task, **Then** task is stored with user's ID and returned with success response
2. **Given** user has multiple tasks, **When** user requests their task list, **Then** only tasks belonging to that user are returned
3. **Given** user owns a specific task, **When** user updates the task, **Then** task is updated only if it belongs to the user
4. **Given** user attempts to access another user's task, **When** request is made, **Then** system returns 403 Forbidden error

---

### User Story 2 - Secure Authentication & Authorization (Priority: P1)

A user with a valid JWT token from Better Auth can securely access the backend API endpoints. The system validates JWT signature, expiration, and enforces user identity verification for all requests.

**Why this priority**: Security is paramount for protecting user data. Without proper authentication and authorization, user data could be compromised.

**Independent Test**: Can be tested by sending requests with valid tokens, expired tokens, invalid tokens, and mismatched user IDs to ensure proper security enforcement.

**Acceptance Scenarios**:

1. **Given** user has valid JWT token, **When** authenticated request is made to any endpoint, **Then** request is processed successfully
2. **Given** user has expired or invalid JWT token, **When** request is made, **Then** system returns 401 Unauthorized error
3. **Given** user attempts to access resources belonging to another user, **When** request is made with valid token, **Then** system returns 403 Forbidden error

---

### User Story 3 - Task Status Management (Priority: P2)

A user wants to mark their tasks as completed or pending to track their progress. The system provides a dedicated endpoint for toggling task completion status.

**Why this priority**: Task completion is a core feature of any todo application that enables users to track their productivity.

**Independent Test**: Can be tested by creating a task, toggling its completion status, and verifying the change is persisted correctly.

**Acceptance Scenarios**:

1. **Given** user owns an incomplete task, **When** user marks task as complete, **Then** task status changes to completed
2. **Given** user owns a completed task, **When** user marks task as incomplete, **Then** task status changes to pending

---

### Edge Cases

- What happens when JWT token is malformed or missing?
- How does system handle requests with expired tokens?
- What occurs when a user tries to access a non-existent task?
- How does the system handle requests with invalid input data?
- What happens when a user tries to create a task with an empty title?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST validate JWT tokens using BETTER_AUTH_SECRET environment variable on every API request
- **FR-002**: System MUST extract user_id from JWT payload to enforce data isolation
- **FR-003**: System MUST only allow users to access tasks that belong to their user_id
- **FR-004**: System MUST provide CRUD operations for tasks (Create, Read, Update, Delete)
- **FR-005**: System MUST return HTTP 401 for invalid/missing JWT tokens
- **FR-006**: System MUST return HTTP 403 when user tries to access another user's resources
- **FR-007**: System MUST return HTTP 404 when requested task is not found
- **FR-008**: System MUST store tasks with id, user_id, title, description, completed status, created_at, and updated_at
- **FR-009**: System MUST enforce title length between 1-200 characters
- **FR-010**: System MUST enforce description length maximum of 1000 characters
- **FR-011**: System MUST allow filtering tasks by status (all, pending, completed)
- **FR-012**: System MUST provide PATCH endpoint to toggle task completion status
- **FR-013**: System MUST connect to Neon Serverless PostgreSQL database using the connection string from Neon_db_url environment variable
- **FR-014**: System MUST use FastAPI framework with SQLModel ORM
- **FR-015**: System MUST return consistent JSON responses with proper error handling
- **FR-016**: System MUST filter by JWT user_id regardless of user_id in URL path
- **FR-017**: System MUST verify JWT token signature using BETTER_AUTH_SECRET environment variable
- **FR-018**: System MUST validate JWT token expiration before processing requests
- **FR-019**: System MUST provide GET endpoint to list all tasks for authenticated user
- **FR-020**: System MUST provide POST endpoint to create new tasks for authenticated user
- **FR-021**: System MUST provide GET endpoint to retrieve specific task by ID
- **FR-022**: System MUST provide PUT endpoint to update task details
- **FR-023**: System MUST provide DELETE endpoint to remove tasks
- **FR-024**: System MUST ensure user_id path parameter doesn't override JWT user identity

### Key Entities

- **Task**: Represents a user's task with id (integer, primary key), user_id (string, indexed foreign reference), title (string 1-200 chars), description (text optional), completed (boolean), created_at (timestamp), updated_at (timestamp)
- **User**: Identity reference managed by Better Auth with user_id as identifier for data isolation

## Environment Variables

The system MUST use the following environment variables for configuration:

- **BETTER_AUTH_SECRET**: The shared secret used to verify JWT tokens issued by Better Auth (e.g., "2iko5uQ1FUv0tf9bn7Z95DHW9GITT9TA")
- **Neon_db_url**: The connection string for the Neon Serverless PostgreSQL database (e.g., "postgresql://neondb_owner:npg_oFhk9uNL8HDT@ep-snowy-silence-a73ll18u-pooler.ap-southeast-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require")

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can create, read, update, and delete their own tasks with 100% success rate when using valid authentication
- **SC-002**: System rejects 100% of unauthorized access attempts with appropriate HTTP status codes (401, 403, 404)
- **SC-003**: Authentication validation occurs in under 100ms for 95% of requests
- **SC-004**: Database operations complete in under 200ms for 95% of requests
- **SC-005**: Zero data leakage occurs between users - each user only sees their own tasks
- **SC-006**: API endpoints respond with appropriate JSON format for 100% of valid requests
- **SC-007**: JWT validation prevents 100% of token-based attacks on user data
