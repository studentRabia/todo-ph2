# Data Model: Premium Frontend UI/UX

**Feature**: 001-premium-frontend-ui
**Date**: 2026-01-07
**Status**: Complete

## Overview

This document defines the UI-level data models (TypeScript interfaces) for the frontend application. These models represent the shape of data consumed by UI components, not database schemas.

---

## Design Tokens

Design tokens are the foundational values that ensure visual consistency across all components.

### Colors

```typescript
interface ColorTokens {
  primary: {
    50: string;   // #EEF2FF
    100: string;  // #E0E7FF
    500: string;  // #6366F1
    600: string;  // #4F46E5 (main)
    700: string;  // #4338CA (hover)
    800: string;  // #3730A3
  };
  gray: {
    50: string;   // #FAFAFA (background)
    100: string;  // #F5F5F5
    200: string;  // #E5E7EB (border)
    300: string;  // #D1D5DB
    500: string;  // #6B7280 (text-secondary)
    700: string;  // #374151 (text-primary)
    900: string;  // #111827 (text-heading)
  };
  success: string;   // #10B981
  danger: string;    // #EF4444
  warning: string;   // #F59E0B
}
```

### Typography

```typescript
interface TypographyTokens {
  fontFamily: {
    sans: string;  // 'Inter', system-ui, sans-serif
    mono: string;  // 'JetBrains Mono', monospace
  };
  fontSize: {
    xs: string;    // 12px
    sm: string;    // 14px
    base: string;  // 16px
    lg: string;    // 18px
    xl: string;    // 20px
    '2xl': string; // 24px
    '3xl': string; // 32px
  };
  fontWeight: {
    normal: number;   // 400
    medium: number;   // 500
    semibold: number; // 600
  };
  lineHeight: {
    tight: number;   // 1.25
    normal: number;  // 1.5
    relaxed: number; // 1.625
  };
}
```

### Spacing

```typescript
interface SpacingTokens {
  0: string;    // 0px
  1: string;    // 4px
  2: string;    // 8px
  3: string;    // 12px
  4: string;    // 16px
  5: string;    // 20px
  6: string;    // 24px
  8: string;    // 32px
  10: string;   // 40px
  12: string;   // 48px
  16: string;   // 64px
}
```

### Shadows & Borders

```typescript
interface EffectTokens {
  shadow: {
    sm: string;   // 0 1px 2px rgba(0,0,0,0.05)
    md: string;   // 0 1px 3px rgba(0,0,0,0.1)
    lg: string;   // 0 4px 6px rgba(0,0,0,0.1)
  };
  borderRadius: {
    sm: string;   // 4px
    md: string;   // 8px
    lg: string;   // 12px
    full: string; // 9999px
  };
  transition: {
    fast: string;    // 150ms ease-out
    normal: string;  // 200ms ease-out
    slow: string;    // 300ms ease-out
  };
}
```

---

## Domain Entities

### User

```typescript
interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  createdAt: string; // ISO date
}
```

### Task

```typescript
interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;  // ISO date
  updatedAt: string;  // ISO date
  userId: string;
}

type TaskCreateInput = Pick<Task, 'title' | 'description'>;
type TaskUpdateInput = Partial<Pick<Task, 'title' | 'description' | 'completed'>>;
```

### AuthSession

```typescript
interface AuthSession {
  user: User;
  token: string;
  expiresAt: string; // ISO date
}

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterCredentials {
  email: string;
  password: string;
  name: string;
}
```

---

## Component Props

### Button

```typescript
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'destructive' | 'ghost';
  size: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
}
```

### Input

```typescript
interface InputProps {
  type: 'text' | 'email' | 'password';
  label: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
}
```

### Card

```typescript
interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  onClick?: () => void;
}

interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
}

interface CardBodyProps {
  children: React.ReactNode;
  className?: string;
}
```

### TaskCard

```typescript
interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
}
```

### Skeleton

```typescript
interface SkeletonProps {
  variant: 'text' | 'circular' | 'rectangular';
  width?: string | number;
  height?: string | number;
  className?: string;
}
```

### Dialog

```typescript
interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
}

interface ConfirmDialogProps extends Omit<DialogProps, 'children'> {
  confirmLabel: string;
  cancelLabel?: string;
  onConfirm: () => void;
  variant: 'danger' | 'warning' | 'info';
}
```

### EmptyState

```typescript
interface EmptyStateProps {
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  illustration?: 'tasks' | 'search' | 'error';
}
```

---

## Form State

### LoginForm

```typescript
interface LoginFormState {
  email: string;
  password: string;
  errors: {
    email?: string;
    password?: string;
    form?: string;
  };
  isSubmitting: boolean;
}
```

### RegisterForm

```typescript
interface RegisterFormState {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  errors: {
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    form?: string;
  };
  isSubmitting: boolean;
}
```

---

## Validation Rules

```typescript
const validationRules = {
  email: {
    required: 'Email is required',
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: 'Please enter a valid email address',
    },
  },
  password: {
    required: 'Password is required',
    minLength: {
      value: 8,
      message: 'Password must be at least 8 characters',
    },
  },
  name: {
    required: 'Name is required',
    minLength: {
      value: 2,
      message: 'Name must be at least 2 characters',
    },
  },
  taskTitle: {
    required: 'Task title is required',
    maxLength: {
      value: 200,
      message: 'Task title cannot exceed 200 characters',
    },
  },
};
```

---

## State Transitions

### Task States

```
[pending] --toggle--> [completed]
[completed] --toggle--> [pending]
[any] --delete--> [removed]
```

### Form States

```
[idle] --focus--> [editing]
[editing] --blur--> [idle | error]
[editing] --submit--> [submitting]
[submitting] --success--> [idle]
[submitting] --failure--> [error]
[error] --edit--> [editing]
```

### Auth States

```
[anonymous] --login--> [authenticated]
[anonymous] --register--> [authenticated]
[authenticated] --logout--> [anonymous]
[authenticated] --expire--> [anonymous]
```
