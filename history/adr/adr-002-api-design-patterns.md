# ADR-002: API Design and Security Patterns

> **Scope**: Document decision clusters, not individual technology choices. Group related decisions that work together (e.g., "API Design Patterns" not separate ADRs for authentication, endpoints, security).

- **Status:** Accepted
- **Date:** 2026-01-09
- **Feature:** todo-backend-auth
- **Context:** Design REST API endpoints for Todo application backend that integrate with existing Next.js + Better Auth frontend. Need to establish consistent patterns for authentication, security enforcement, and data isolation while maintaining compatibility with frontend API consumption patterns.

<!-- Significance checklist (ALL must be true to justify this ADR)
     1) Impact: Long-term consequence for architecture/platform/security?
     2) Alternatives: Multiple viable options considered with tradeoffs?
     3) Scope: Cross-cutting concern (not an isolated detail)?
     If any are false, prefer capturing as a PHR note instead of an ADR. -->

## Decision

Adopt a security-first REST API design with JWT-based authentication and strict user isolation:

- **Endpoint Structure**: RESTful endpoints following /api/{user_id}/tasks pattern
- **Authentication**: JWT token validation on all endpoints via dependency injection
- **Authorization**: User isolation by filtering queries with JWT user_id (ignoring path user_id)
- **Error Handling**: Consistent error responses with appropriate HTTP status codes
- **Security Pattern**: Path parameter user_id ignored in favor of JWT user_id for security
- **Response Format**: Consistent JSON responses across all endpoints

## Consequences

### Positive

- Strong security boundaries preventing cross-user data access
- Consistent API patterns across all endpoints
- Clear separation between authentication and authorization
- Predictable error handling for frontend consumption
- Alignment with industry REST API standards
- Protection against user ID manipulation attacks

### Negative

- Additional complexity in endpoint implementation to ensure JWT user_id is used
- Potential confusion about purpose of path parameter when it's ignored
- Need for careful testing to ensure security patterns are properly enforced
- Slight overhead in JWT validation on every request
- Possible performance impact from additional validation layers

## Alternatives Considered

Alternative Pattern A: Path-based user identification with minimal JWT validation
- Pros: Simpler implementation, direct correlation between path and data access
- Cons: Vulnerable to user ID manipulation, weaker security model

Alternative Pattern B: GraphQL API instead of REST
- Pros: More flexible querying, single endpoint for multiple operations
- Cons: Would require frontend changes, steeper learning curve, different security patterns

Alternative Pattern C: Session-based authentication instead of JWT
- Pros: Simpler server-side control over authentication state
- Cons: Would not align with Better Auth's JWT approach, requires server-side sessions

Why rejected: Selected pattern provides the strongest security model while maintaining compatibility with Better Auth's JWT system and existing frontend expectations.

## References

- Feature Spec: ../specs/001-todo-backend-auth/spec.md
- Implementation Plan: ../specs/001-todo-backend-auth/plan.md
- Related ADRs: ../history/adr/adr-001-backend-technology-stack.md
- Evaluator Evidence: PHR records in history/prompts/001-todo-backend-auth/