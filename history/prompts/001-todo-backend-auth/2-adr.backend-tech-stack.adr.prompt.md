---
id: 2
title: "ADR backend tech stack"
stage: adr
date_iso: 2026-01-09
surface: agent
model: claude-opus-4-5-20251101
feature: todo-backend-auth
branch: 001-todo-backend-auth
user: DELL
command: "/sp.adr backend-tech-stack"
labels: ["architecture", "decision", "backend", "fastapi", "jwt"]
links:
  spec: "../specs/001-todo-backend-auth/spec.md"
  ticket: null
  adr: "../history/adr/adr-001-backend-technology-stack.md"
  pr: null
files_yaml:
  - "history/adr/adr-001-backend-technology-stack.md"
tests_yaml: []
---

# PHR: ADR backend tech stack

## User Input

```
/sp.adr backend-tech-stack

Context:
This ADR documents the backend architecture decisions for Hackathon Phase II Todo Full-Stack Web Application.

Decision:
Adopt a stateless Python FastAPI backend using SQLModel ORM, Neon Serverless PostgreSQL, and JWT-based authentication issued by Better Auth.

Drivers:
- Hackathon Phase-II requirements
- Spec-driven development constraints
- Frontend already implemented using Next.js + Better Auth
- Need for secure multi-user isolation
- Cloud-native, serverless-friendly backend

Options Considered:
1. FastAPI + SQLModel + JWT (Selected)
2. FastAPI nauthorized access returns 401 or 403

Tradeoffs:
- JWT revocation is harder than session-based auth
- Requires careful secret management
- Slightly more complexity in middleware setup
- Token expiration requires frontend refresh handling

Consequences:
- Backend is fully stateless
- Horizontal scaling becomes trivial
- Strong security boundaries enforced
- Frontend and backend can evolve independently
- Architecture is hackathon-judge friendly and production-aligned

Status:
Accepted

Date:
2026-01-09
```

## Response Summary

Created an Architecture Decision Record (ADR-001) documenting the backend technology stack decision. The ADR captures:

- The decision to use FastAPI + SQLModel + Neon PostgreSQL + JWT authentication
- The context of Hackathon Phase II with an existing Next.js + Better Auth frontend
- Positive consequences including stateless architecture, strong typing, and security
- Negative consequences including JWT complexity and secret management
- Alternatives considered (Node.js/Express, Node.js/NestJS, Django) and reasons for rejection
- Proper references to the feature specification

The ADR follows the template structure and addresses the significance checklist criteria by documenting a decision with long-term architectural impact, multiple viable alternatives with tradeoffs, and cross-cutting concerns affecting multiple system components.

## Outcome

ADR successfully created at `history/adr/adr-001-backend-technology-stack.md` documenting the backend technology stack decision. The ADR provides justification for the architectural choice and will serve as a reference for future development decisions.