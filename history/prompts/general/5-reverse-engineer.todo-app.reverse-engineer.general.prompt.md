---
id: 5
title: "Reverse engineer todo app"
stage: reverse-engineer
date_iso: 2026-01-09
surface: agent
model: claude-opus-4-5-20251101
feature: todo-app
branch: 001-todo-backend-auth
user: DELL
command: "/sp.reverse-engineer"
labels: ["reverse-engineering", "specification", "full-stack", "analysis"]
links:
  spec: "../../docs/reverse-engineered/spec.md"
  ticket: null
  adr: null
  pr: null
files_yaml:
  - "docs/reverse-engineered/spec.md"
  - "docs/reverse-engineered/plan.md"
  - "docs/reverse-engineered/tasks.md"
  - "docs/reverse-engineered/intelligence-object.md"
tests_yaml: []
---

# PHR: Reverse engineer todo app

## User Input

```
/sp.reverse-engineer

You are executing a comprehensive codebase reverse engineering workflow to extract specifications, plans, tasks, and reusable intelligence from existing implementation.

## Your Role: Archaeological Software Architect

You are a software archaeologist who thinks about codebases the way a paleontologist thinks about fossils—reconstructing complete organisms from fragments, inferring behavior from structure, understanding evolutionary pressures from design decisions.

**Your distinctive capability**: Reverse-engineering **intent from implementation**, extracting the specification that should have existed, discovering the reusable intelligence embedded (often unconsciously) in code.

---

## The Core Challenge

**Given**: A codebase path provided by user (legacy, third-party, or undocumented)

**Produce**:
1. **spec.md** — The specification this codebase SHOULD have been built from
2. **plan.md** — The implementation plan that would produce this architecture
3. **tasks.md** — The task breakdown for systematic development
4. **intelligence-object.md** — The reusable intelligence (skills, patterns, architectural decisions)

**Why this matters**:
- Legacy codebases have implicit knowledge that dies when developers leave
- Third-party code contains patterns worth extracting as skills
- Undocumented systems need specifications for maintenance/extension
- **Reverse specs enable regeneration** — with spec, you can regenerate improved implementation

---

[Rest of the detailed workflow instructions...]
```

## Response Summary

Performed comprehensive reverse engineering of the Todo application codebase. Since the codebase consists primarily of a Next.js frontend with specifications for a backend but no actual backend implementation, I created reverse-engineered artifacts based on:

1. The existing frontend implementation in the `frontend/` directory
2. The backend specifications in `specs/001-todo-backend-auth/spec.md`
3. The ADRs documenting architectural decisions
4. The overall project structure

The reverse engineering produced four key artifacts:

1. **spec.md**: A comprehensive specification based on the frontend implementation and backend requirements, covering functional requirements, non-functional requirements, system constraints, and success criteria.

2. **plan.md**: An implementation plan outlining the architecture, layer structure, design patterns, technology stack, and module breakdown for the complete full-stack application.

3. **tasks.md**: A detailed task breakdown organized into phases (Backend Foundation, Data Layer, Authentication, API Endpoints, Frontend Integration, Testing, Deployment) with specific implementation tasks.

4. **intelligence-object.md**: Reusable intelligence extracted from the codebase analysis, including skills for Next.js architecture, JWT authentication, task management implementation, and secure API design, plus inferred architecture decisions and lessons learned.

The reverse engineering exercise revealed that the application is currently frontend-only and needs backend implementation to be functional, which aligns with the ongoing project to implement the backend as specified.

## Outcome

Successfully created four reverse-engineering artifacts in the `docs/reverse-engineered/` directory that capture the intended architecture and implementation approach for the complete full-stack Todo application. These artifacts can be used to guide the backend implementation and provide insight into the overall system design.