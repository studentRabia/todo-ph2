# Component API Contracts: Premium Frontend UI/UX

**Feature**: 001-premium-frontend-ui
**Date**: 2026-01-07
**Status**: Complete

## Overview

This document defines the API contracts for all UI components. These contracts specify the props, variants, and behaviors that each component must implement.

---

## Core UI Components

### Button

```typescript
// components/ui/button.tsx
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Visual variant of the button
   * @default "primary"
   */
  variant?: 'primary' | 'secondary' | 'destructive' | 'ghost';

  /**
   * Size of the button
   * @default "md"
   */
  size?: 'sm' | 'md' | 'lg';

  /**
   * Shows loading spinner and disables interactions
   * @default false
   */
  loading?: boolean;

  /**
   * Makes button full width of container
   * @default false
   */
  fullWidth?: boolean;

  /**
   * Icon to display before text
   */
  leftIcon?: React.ReactNode;

  /**
   * Icon to display after text
   */
  rightIcon?: React.ReactNode;
}

// Usage examples
<Button variant="primary" size="md">Sign In</Button>
<Button variant="secondary" leftIcon={<PlusIcon />}>Add Task</Button>
<Button variant="destructive" loading={isDeleting}>Delete</Button>
```

**Visual States**:
- Default: Base styling for variant
- Hover: Slightly darker/lighter background
- Active: Pressed appearance (scale 0.98)
- Focus: Ring outline (2px, offset 2px)
- Disabled: 50% opacity, no interactions
- Loading: Spinner replaces content, disabled

---

### Input

```typescript
// components/ui/input.tsx
export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /**
   * Label text displayed above input
   */
  label: string;

  /**
   * Error message to display below input
   */
  error?: string;

  /**
   * Helper text displayed below input (hidden when error present)
   */
  helperText?: string;

  /**
   * Size variant
   * @default "md"
   */
  size?: 'sm' | 'md' | 'lg';

  /**
   * Icon to display on left side
   */
  leftIcon?: React.ReactNode;

  /**
   * Icon to display on right side
   */
  rightIcon?: React.ReactNode;
}

// Usage examples
<Input label="Email" type="email" placeholder="you@example.com" />
<Input label="Password" type="password" error="Password is required" />
<Input label="Search" leftIcon={<SearchIcon />} />
```

**Visual States**:
- Default: Gray border, white background
- Focus: Primary color border, focus ring
- Error: Red border, red error text below
- Disabled: Gray background, 50% opacity

---

### Card

```typescript
// components/ui/card.tsx
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Whether card should have hover effect
   * @default false
   */
  hoverable?: boolean;

  /**
   * Padding size
   * @default "md"
   */
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}
export interface CardBodyProps extends React.HTMLAttributes<HTMLDivElement> {}
export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

// Usage examples
<Card hoverable onClick={handleClick}>
  <Card.Header>Title</Card.Header>
  <Card.Body>Content</Card.Body>
  <Card.Footer>Actions</Card.Footer>
</Card>
```

**Visual Specifications**:
- Background: White (#FFFFFF)
- Border: 1px solid gray-200
- Border radius: 8px (md)
- Shadow: 0 1px 3px rgba(0,0,0,0.1)
- Hover (if hoverable): Shadow increases, slight translateY

---

### Skeleton

```typescript
// components/ui/skeleton.tsx
export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Shape variant
   * @default "rectangular"
   */
  variant?: 'text' | 'circular' | 'rectangular';

  /**
   * Width of skeleton
   */
  width?: string | number;

  /**
   * Height of skeleton
   */
  height?: string | number;

  /**
   * Animation enabled
   * @default true
   */
  animate?: boolean;
}

// Usage examples
<Skeleton variant="text" width="100%" />
<Skeleton variant="circular" width={40} height={40} />
<Skeleton variant="rectangular" width="100%" height={120} />
```

**Visual Specifications**:
- Background: gray-200 (#E5E7EB)
- Animation: pulse (opacity 1 → 0.5 → 1, 2s duration)
- Border radius: Based on variant (text=4px, circular=50%, rectangular=8px)

---

### Dialog

```typescript
// components/ui/dialog.tsx
export interface DialogProps {
  /**
   * Controls visibility
   */
  open: boolean;

  /**
   * Called when dialog should close
   */
  onClose: () => void;

  /**
   * Dialog title
   */
  title: string;

  /**
   * Optional description text
   */
  description?: string;

  /**
   * Dialog content
   */
  children: React.ReactNode;

  /**
   * Size of dialog
   * @default "md"
   */
  size?: 'sm' | 'md' | 'lg';
}

export interface ConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'warning' | 'info';
  loading?: boolean;
}

// Usage examples
<Dialog open={isOpen} onClose={closeDialog} title="Edit Task">
  <TaskForm />
</Dialog>

<ConfirmDialog
  open={showConfirm}
  onClose={() => setShowConfirm(false)}
  onConfirm={handleDelete}
  title="Delete Task"
  description="Are you sure? This action cannot be undone."
  variant="danger"
/>
```

**Visual Specifications**:
- Backdrop: Black with 50% opacity
- Dialog: White background, rounded-lg, shadow-lg
- Animation: Fade in backdrop, scale up dialog (200ms)
- Sizes: sm=384px, md=448px, lg=512px max-width

---

## Feature Components

### TaskCard

```typescript
// components/tasks/task-card.tsx
export interface TaskCardProps {
  /**
   * Task data to display
   */
  task: Task;

  /**
   * Called when completion toggle is clicked
   */
  onToggleComplete: (id: string) => void;

  /**
   * Called when delete action is triggered
   */
  onDelete: (id: string) => void;

  /**
   * Called when edit action is triggered
   */
  onEdit: (id: string) => void;
}

// Usage
<TaskCard
  task={task}
  onToggleComplete={handleToggle}
  onDelete={handleDelete}
  onEdit={handleEdit}
/>
```

**Visual Specifications**:
- Container: Card component with hoverable
- Checkbox: Left aligned, custom styled
- Title: Semibold, gray-900 (strike-through + gray-500 when completed)
- Actions: Icon buttons on hover (edit, delete)
- Completed state: Reduced opacity (0.7)

---

### TaskList

```typescript
// components/tasks/task-list.tsx
export interface TaskListProps {
  /**
   * Array of tasks to display
   */
  tasks: Task[];

  /**
   * Loading state
   */
  loading?: boolean;

  /**
   * Callbacks for task actions
   */
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
}

// Usage
<TaskList
  tasks={tasks}
  loading={isLoading}
  onToggleComplete={handleToggle}
  onDelete={handleDelete}
  onEdit={handleEdit}
/>
```

**Visual Specifications**:
- Gap between cards: 12px (space-3)
- Loading: Show 3 skeleton cards
- Empty: Show EmptyState component

---

### EmptyState

```typescript
// components/tasks/empty-state.tsx
export interface EmptyStateProps {
  /**
   * Main heading text
   */
  title: string;

  /**
   * Supporting description
   */
  description: string;

  /**
   * Optional action button
   */
  action?: {
    label: string;
    onClick: () => void;
  };

  /**
   * Illustration variant
   * @default "tasks"
   */
  illustration?: 'tasks' | 'search' | 'error';
}

// Usage
<EmptyState
  title="No tasks yet"
  description="Create your first task to get started"
  action={{ label: "Add Task", onClick: openNewTaskDialog }}
  illustration="tasks"
/>
```

**Visual Specifications**:
- Container: Centered, max-width 400px
- Illustration: 120x120px, gray-300 color
- Title: text-lg, font-semibold, gray-900
- Description: text-sm, gray-500
- Action: Primary button, margin-top 16px

---

## Form Components

### LoginForm

```typescript
// components/forms/login-form.tsx
export interface LoginFormProps {
  /**
   * Called on successful form submission
   */
  onSubmit: (credentials: LoginCredentials) => Promise<void>;

  /**
   * Link to registration page
   */
  registerUrl?: string;
}

// Usage
<LoginForm onSubmit={handleLogin} registerUrl="/register" />
```

**Structure**:
1. Email input
2. Password input
3. Submit button (full width)
4. "Don't have an account?" link

---

### RegisterForm

```typescript
// components/forms/register-form.tsx
export interface RegisterFormProps {
  /**
   * Called on successful form submission
   */
  onSubmit: (credentials: RegisterCredentials) => Promise<void>;

  /**
   * Link to login page
   */
  loginUrl?: string;
}

// Usage
<RegisterForm onSubmit={handleRegister} loginUrl="/login" />
```

**Structure**:
1. Name input
2. Email input
3. Password input
4. Confirm password input
5. Submit button (full width)
6. "Already have an account?" link

---

## Layout Components

### Header

```typescript
// components/layout/header.tsx
export interface HeaderProps {
  /**
   * Current user (null if not authenticated)
   */
  user: User | null;

  /**
   * Called when logout is clicked
   */
  onLogout?: () => void;
}

// Usage
<Header user={currentUser} onLogout={handleLogout} />
```

**Structure**:
1. Logo/brand (left)
2. Navigation (center, if applicable)
3. User menu with logout (right)

**Visual Specifications**:
- Height: 64px
- Background: White
- Border-bottom: 1px solid gray-200
- Padding: 0 24px
- Position: Sticky top

---

## Responsive Breakpoints

All components must adapt to these breakpoints:

```typescript
const breakpoints = {
  sm: '640px',   // Mobile landscape / small tablet
  md: '768px',   // Tablet
  lg: '1024px',  // Desktop
  xl: '1280px',  // Large desktop
};
```

**Mobile-first approach**: Base styles are mobile, add complexity at larger sizes.
