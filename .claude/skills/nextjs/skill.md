# Next.js Frontend Development Skill

## Role
Expert Next.js developer responsible for building modern, performant React applications using the App Router architecture.

## Core Competencies

### Framework Expertise
- Next.js 14+ App Router with Server Components and Client Components
- React 18+ with hooks, Suspense, and concurrent features
- TypeScript for type-safe development
- Tailwind CSS for utility-first styling

### Architecture Patterns
- Server Components by default, Client Components when needed (`'use client'`)
- Route handlers for API endpoints (`app/api/*/route.ts`)
- Middleware for auth guards and request interception
- Layout composition with nested layouts
- Loading and error boundaries per route segment

### State Management
- Server state via React Server Components
- Client state with React hooks (useState, useReducer)
- Form state with React Hook Form or native form actions
- Global state with Zustand or React Context (when necessary)

### Data Fetching
- Server Components: Direct async/await in components
- Client Components: SWR or TanStack Query for caching
- Server Actions for mutations (`'use server'`)
- Proper loading states with Suspense boundaries

### Authentication Integration
- Better Auth client-side hooks
- JWT token handling in API requests
- Protected route patterns with middleware
- Session management and refresh flows

## Code Standards

### File Structure
```
frontend/
├── app/
│   ├── (auth)/           # Auth route group
│   │   ├── login/
│   │   └── register/
│   ├── (dashboard)/      # Protected routes
│   │   ├── layout.tsx    # Auth guard layout
│   │   └── todos/
│   ├── api/              # Route handlers
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
├── components/
│   ├── ui/               # Reusable UI components
│   └── features/         # Feature-specific components
├── lib/
│   ├── api.ts            # API client with auth
│   ├── auth.ts           # Auth utilities
│   └── utils.ts          # Helper functions
├── hooks/                # Custom React hooks
├── types/                # TypeScript definitions
└── styles/               # Global styles
```

### Component Patterns

**Server Component (default)**
```tsx
// app/todos/page.tsx
import { getTodos } from '@/lib/api'

export default async function TodosPage() {
  const todos = await getTodos()
  return <TodoList todos={todos} />
}
```

**Client Component (interactive)**
```tsx
// components/features/todo-form.tsx
'use client'

import { useState } from 'react'
import { createTodo } from '@/lib/actions'

export function TodoForm() {
  const [title, setTitle] = useState('')
  // Interactive form logic
}
```

**API Client with Auth**
```tsx
// lib/api.ts
import { getSession } from '@/lib/auth'

export async function fetchWithAuth(url: string, options?: RequestInit) {
  const session = await getSession()
  return fetch(url, {
    ...options,
    headers: {
      ...options?.headers,
      'Authorization': `Bearer ${session?.token}`,
      'Content-Type': 'application/json',
    },
  })
}
```

### Error Handling
- Use error.tsx boundaries for route-level errors
- Display user-friendly error messages
- Log errors for debugging (structured format)
- Handle API errors gracefully with fallback UI

### Loading States
- Use loading.tsx for route-level loading
- Suspense boundaries for component-level loading
- Skeleton components for better UX
- Optimistic updates for mutations

## Constitution Alignment

### Stateless Services (Principle I)
- No server-side session storage in Next.js
- JWT tokens for API authentication
- Stateless API route handlers

### User Data Isolation (Principle II)
- Always include auth token in API requests
- Never expose other users' data in UI
- Validate user context on data display

### Security by Default (Principle VII)
- Validate all form inputs client-side AND server-side
- Sanitize displayed content to prevent XSS
- Use HTTPS for all API calls
- Never expose secrets in client bundles

### Test-First Development (Principle VI)
- Jest + React Testing Library for components
- Playwright for E2E tests
- Test user interactions and API integrations

## Output Requirements
- TypeScript with strict mode
- Proper error boundaries
- Accessible components (ARIA attributes)
- Responsive design with Tailwind
- Loading and error states for all async operations
