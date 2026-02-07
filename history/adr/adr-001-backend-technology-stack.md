# ADR-001: Backend Technology Stack

> **Scope**: Document decision clusters, not individual technology choices. Group related decisions that work together (e.g., "Backend Stack" not separate ADRs for framework, ORM, database, auth).

- **Status:** Accepted
- **Date:** 2026-01-09
- **Feature:** todo-backend-auth
- **Context:** Hackathon Phase II Todo Full-Stack Web Application where frontend is already implemented with Next.js + Better Auth. Need to select a backend stack that integrates well with existing frontend auth system, provides secure multi-user isolation, and follows cloud-native, serverless-friendly patterns.

<!-- Significance checklist (ALL must be true to justify this ADR)
     1) Impact: Long-term consequence for architecture/platform/security?
     2) Alternatives: Multiple viable options considered with tradeoffs?
     3) Scope: Cross-cutting concern (not an isolated detail)?
     If any are false, prefer capturing as a PHR note instead of an ADR. -->

## Decision

Adopt a stateless Python FastAPI backend using SQLModel ORM, Neon Serverless PostgreSQL, and JWT-based authentication issued by Better Auth.

- Framework: FastAPI (Python 3.11+)
- ORM: SQLModel (for type safety and SQLAlchemy integration)
- Database: Neon Serverless PostgreSQL (cloud-native, serverless)
- Authentication: JWT verification using Better Auth shared secret
- Architecture: Stateless, microservice-friendly design
- API Style: RESTful endpoints with consistent JSON responses

## Consequences

### Positive

- Backend is fully stateless enabling horizontal scaling
- Strong typing support with Pydantic models throughout
- Excellent async performance with ASGI framework
- Seamless integration with Better Auth JWT tokens
- Serverless database scales automatically with demand
- Strong security boundaries with JWT-based auth
- Clean separation between frontend and backend concerns
- Python ecosystem offers rich tooling for development

### Negative

- JWT revocation is harder than session-based auth (require token expiration strategies)
- Requires careful secret management between frontend/backend
- Slightly more complexity in authentication middleware setup
- Token expiration requires frontend refresh handling
- Learning curve for team members unfamiliar with Python/FastAPI
- Potential cold start issues with serverless infrastructure

## Alternatives Considered

Alternative Stack A: Node.js + Express + Prisma + PostgreSQL
- Pros: Same language as frontend (JavaScript/TypeScript), familiar to many developers
- Cons: Potential for inconsistent auth patterns, less type safety between frontend/backend

Alternative Stack B: Node.js + NestJS + TypeORM + MongoDB
- Pros: More enterprise-oriented framework, flexible schema
- Cons: Additional complexity, different auth patterns, not aligned with Better Auth

Alternative Stack C: Django + DRF + PostgreSQL
- Pros: Mature ecosystem, built-in admin, auth system
- Cons: Heavier framework, not stateless by default, different auth approach than selected

Why rejected: Selected stack offers better alignment with serverless requirements, stronger type safety with SQLModel, better async performance, and closer integration with Better Auth JWT system.

## References

- Feature Spec: ../specs/001-todo-backend-auth/spec.md
- Implementation Plan: [Not yet created]
- Related ADRs: None
- Evaluator Evidence: PHR records in history/prompts/001-todo-backend-auth/