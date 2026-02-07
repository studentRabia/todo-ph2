# Tasks: Premium Frontend UI/UX

**Input**: Design documents from `/specs/001-premium-frontend-ui/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/component-api.md, quickstart.md

**Tests**: Tests are NOT explicitly requested in the feature specification. Test tasks are omitted.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app (frontend only)**: `frontend/` at repository root
- Structure follows plan.md: `frontend/app/`, `frontend/components/`, `frontend/lib/`, `frontend/hooks/`, `frontend/types/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization with Next.js 14+ and all dependencies

- [x] T001 Create Next.js 14+ project with TypeScript and Tailwind in `frontend/` using create-next-app
- [x] T002 [P] Install core dependencies: class-variance-authority, clsx, tailwind-merge, lucide-react
- [x] T003 [P] Install form dependencies: react-hook-form, @hookform/resolvers, zod
- [x] T004 [P] Install UI dependencies: @radix-ui/react-dialog, @radix-ui/react-slot
- [x] T005 [P] Install dev dependencies: prettier, prettier-plugin-tailwindcss
- [x] T006 Configure Tailwind with design tokens (colors, fonts, shadows) in `frontend/tailwind.config.ts`
- [x] T007 [P] Configure Inter font in `frontend/app/layout.tsx`
- [x] T008 [P] Create utility function cn() in `frontend/lib/utils.ts`
- [x] T009 [P] Create TypeScript interfaces in `frontend/types/index.ts` (User, Task, AuthSession, LoginCredentials, RegisterCredentials)
- [x] T010 Update global styles with base tokens in `frontend/app/globals.css`

---

## Phase 2: Foundational (Design System Core)

**Purpose**: Core UI components that ALL user stories depend on - MUST be complete before ANY user story

**CRITICAL**: No user story work can begin until this phase is complete

- [x] T011 Create Button component with variants (primary, secondary, destructive, ghost) in `frontend/components/ui/button.tsx`
- [x] T012 [P] Create Input component with label, error, helper text in `frontend/components/ui/input.tsx`
- [x] T013 [P] Create Card component with Card.Header, Card.Body, Card.Footer in `frontend/components/ui/card.tsx`
- [x] T014 [P] Create Skeleton component (text, circular, rectangular variants) in `frontend/components/ui/skeleton.tsx`
- [x] T015 Create Dialog and ConfirmDialog components using Radix UI in `frontend/components/ui/dialog.tsx`
- [x] T016 [P] Create mock data for development in `frontend/lib/mock-data.ts`

**Checkpoint**: Design system core ready - user story implementation can now begin

---

## Phase 3: User Story 1 - First Impression Authentication (Priority: P1)

**Goal**: New users encounter a login/registration experience that immediately communicates professionalism and trust with centered, minimal design

**Independent Test**: Visit login/register pages and verify visual polish, form behavior, responsive design across device sizes (375px, 768px, 1200px+)

### Implementation for User Story 1

- [x] T017 [US1] Create auth route group layout in `frontend/app/(auth)/layout.tsx` (centered, max-width 400px)
- [x] T018 [P] [US1] Create form validation hook with Zod in `frontend/hooks/use-form-validation.ts`
- [x] T019 [US1] Create LoginForm component with email/password fields in `frontend/components/forms/login-form.tsx`
- [x] T020 [US1] Create RegisterForm component with name/email/password/confirm fields in `frontend/components/forms/register-form.tsx`
- [x] T021 [US1] Create login page using LoginForm in `frontend/app/(auth)/login/page.tsx`
- [x] T022 [US1] Create register page using RegisterForm in `frontend/app/(auth)/register/page.tsx`
- [x] T023 [US1] Add inline validation feedback and calm error messages to forms
- [x] T024 [US1] Add loading states to form submission buttons

**Checkpoint**: User Story 1 complete - auth pages show professional styling, form validation works, responsive at all breakpoints

---

## Phase 4: User Story 2 - Task Dashboard Experience (Priority: P1)

**Goal**: Authenticated users view tasks in a clean dashboard with card-based UI, clear visual hierarchy for task states, and thoughtful empty states

**Independent Test**: Log in and view tasks page - verify card styling, empty state, completed task differentiation, responsive behavior

### Implementation for User Story 2

- [x] T025 [US2] Create dashboard route group layout with header in `frontend/app/(dashboard)/layout.tsx`
- [x] T026 [P] [US2] Create Header component with logo and user menu in `frontend/components/layout/header.tsx`
- [x] T027 [US2] Create TaskCard component with checkbox, title, actions in `frontend/components/tasks/task-card.tsx`
- [x] T028 [US2] Create TaskList component with gap spacing in `frontend/components/tasks/task-list.tsx`
- [x] T029 [US2] Create EmptyState component with illustration in `frontend/components/tasks/empty-state.tsx`
- [x] T030 [US2] Create tasks dashboard page with TaskList in `frontend/app/(dashboard)/tasks/page.tsx`
- [x] T031 [US2] Add completed task visual differentiation (opacity reduction, strike-through)
- [x] T032 [US2] Add hover actions (edit, delete icons) to TaskCard

**Checkpoint**: User Story 2 complete - dashboard shows tasks as styled cards, empty state is thoughtful, completed tasks visually distinct

---

## Phase 5: User Story 3 - Responsive Multi-Device Experience (Priority: P2)

**Goal**: Application feels intentionally designed for each screen size (mobile 375px, tablet 768px, desktop 1200px+) - not just shrunk desktop

**Independent Test**: View all pages at mobile, tablet, desktop breakpoints - verify no horizontal scroll, appropriate touch targets, smooth breakpoint transitions

### Implementation for User Story 3

- [x] T033 [US3] Audit and update auth layout for mobile-first responsiveness in `frontend/app/(auth)/layout.tsx`
- [x] T034 [US3] Audit and update dashboard layout for tablet/desktop breakpoints in `frontend/app/(dashboard)/layout.tsx`
- [x] T035 [P] [US3] Add responsive touch targets (min 44x44px) to Button component in `frontend/components/ui/button.tsx`
- [x] T036 [P] [US3] Add responsive touch targets to Input component in `frontend/components/ui/input.tsx`
- [x] T037 [US3] Update TaskCard for mobile layout (stacked actions) in `frontend/components/tasks/task-card.tsx`
- [x] T038 [US3] Update Header for mobile (hamburger menu if needed) in `frontend/components/layout/header.tsx`
- [x] T039 [US3] Verify no horizontal scrolling at 320px minimum width across all pages

**Checkpoint**: User Story 3 complete - all pages work beautifully at mobile, tablet, desktop with no layout breaks

---

## Phase 6: User Story 4 - Interactive Feedback & Microinteractions (Priority: P2)

**Goal**: Users receive immediate, subtle visual feedback on all interactions - hover states, loading skeletons, confirmation dialogs for destructive actions

**Independent Test**: Interact with all clickable elements - verify hover/active/focus states, loading states use skeletons, delete shows confirmation

### Implementation for User Story 4

- [x] T040 [US4] Add hover state transitions (150ms) to Button component in `frontend/components/ui/button.tsx`
- [x] T041 [P] [US4] Add focus ring styles to Input component in `frontend/components/ui/input.tsx`
- [x] T042 [P] [US4] Add hoverable shadow transition to Card component in `frontend/components/ui/card.tsx`
- [x] T043 [US4] Add skeleton loading state to TaskList in `frontend/components/tasks/task-list.tsx`
- [x] T044 [US4] Add delete confirmation dialog to TaskCard using ConfirmDialog in `frontend/components/tasks/task-card.tsx`
- [x] T045 [US4] Add loading skeleton to auth pages during form submission
- [x] T046 [US4] Add loading skeleton to dashboard page during data fetch in `frontend/app/(dashboard)/tasks/page.tsx`

**Checkpoint**: User Story 4 complete - all elements have feedback states, loading uses skeletons, destructive actions require confirmation

---

## Phase 7: User Story 5 - Consistent Design System (Priority: P3)

**Goal**: Every page uses identical spacing rhythm (8px grid), color palette, typography scale, and component styles - no visual inconsistencies

**Independent Test**: Compare visual elements across all pages - verify spacing, colors, typography, component styles match design tokens

### Implementation for User Story 5

- [x] T047 [P] [US5] Create design-tokens.ts with all tokens exported in `frontend/lib/design-tokens.ts`
- [x] T048 [US5] Audit all components for spacing consistency (8px grid) and fix deviations
- [x] T049 [US5] Audit all components for typography hierarchy (32px/20px/14px/12px) and fix deviations
- [x] T050 [US5] Audit all components for color consistency (primary-600, gray-700, gray-500) and fix deviations
- [x] T051 [US5] Verify all interactive elements use primary/secondary/destructive variants consistently
- [x] T052 [US5] Final visual pass: ensure no default browser styling on any visible element

**Checkpoint**: User Story 5 complete - design system is 100% consistent across all pages

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Final improvements affecting multiple user stories

- [x] T053 Create root page with redirect to login or dashboard in `frontend/app/page.tsx`
- [x] T054 [P] Add edge case handling: long task title truncation with ellipsis
- [x] T055 [P] Add edge case handling: image fallback placeholders
- [x] T056 [P] Add edge case handling: form validation error animations
- [x] T057 Verify WCAG AA color contrast compliance across all components
- [x] T058 Run quickstart.md validation (dev server starts, styles apply, font loads)
- [x] T059 Final visual regression check against Linear/Notion/Vercel quality standard

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-7)**: All depend on Foundational phase completion
  - US1 (P1) and US2 (P1) can proceed in parallel
  - US3 (P2) and US4 (P2) can proceed in parallel after US1/US2
  - US5 (P3) should follow all other stories
- **Polish (Phase 8)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (Auth)**: Can start after Foundational - No dependencies on other stories
- **User Story 2 (Dashboard)**: Can start after Foundational - No dependencies on US1
- **User Story 3 (Responsive)**: Ideally after US1 + US2 complete (audits existing layouts)
- **User Story 4 (Interactions)**: Ideally after US1 + US2 complete (adds states to existing components)
- **User Story 5 (Design System)**: After all stories complete (final audit and consistency pass)

### Within Each User Story

- Layout/structure before components
- Components before pages
- Core implementation before polish
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel
- US1 and US2 can run in parallel (different pages, different components)
- US3 and US4 can run in parallel (different concerns)
- Tasks within each story marked [P] can run in parallel

---

## Parallel Example: Setup Phase

```bash
# After T001 (project creation), run in parallel:
Task: "Install core dependencies" (T002)
Task: "Install form dependencies" (T003)
Task: "Install UI dependencies" (T004)
Task: "Install dev dependencies" (T005)

# After dependencies, run in parallel:
Task: "Configure Inter font in layout" (T007)
Task: "Create cn() utility" (T008)
Task: "Create TypeScript interfaces" (T009)
```

## Parallel Example: Foundational Phase

```bash
# After T011 (Button), run in parallel:
Task: "Create Input component" (T012)
Task: "Create Card component" (T013)
Task: "Create Skeleton component" (T014)
Task: "Create mock data" (T016)
```

## Parallel Example: User Stories 1 & 2

```bash
# After Foundational complete, run in parallel:
# Developer A: User Story 1 (Auth)
Task: "Create auth layout" (T017)
Task: "Create LoginForm" (T019)
Task: "Create login page" (T021)

# Developer B: User Story 2 (Dashboard)
Task: "Create dashboard layout" (T025)
Task: "Create TaskCard" (T027)
Task: "Create tasks page" (T030)
```

---

## Implementation Strategy

### MVP First (User Story 1 + 2 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL)
3. Complete Phase 3: User Story 1 (Auth)
4. Complete Phase 4: User Story 2 (Dashboard)
5. **STOP and VALIDATE**: Test auth flow and dashboard independently
6. Deploy/demo - Core application is usable

### Incremental Delivery

1. Complete Setup + Foundational -> Foundation ready
2. Add User Story 1 (Auth) -> Test login/register -> Demo
3. Add User Story 2 (Dashboard) -> Test task viewing -> Demo (MVP!)
4. Add User Story 3 (Responsive) -> Test all breakpoints -> Demo
5. Add User Story 4 (Interactions) -> Test feedback states -> Demo
6. Add User Story 5 (Design System) -> Final consistency audit -> Demo
7. Polish phase -> Production ready

### Suggested MVP Scope

**MVP = Setup + Foundational + User Story 1 + User Story 2**

This delivers:
- Professional login/register pages
- Task dashboard with card-based UI
- Empty states
- Basic responsive design (inherent from mobile-first CSS)

MVP Task Count: T001-T032 (32 tasks)

---

## Summary

| Phase | Task Range | Count | Parallelizable |
|-------|------------|-------|----------------|
| Setup | T001-T010 | 10 | 7 tasks |
| Foundational | T011-T016 | 6 | 4 tasks |
| User Story 1 (Auth) | T017-T024 | 8 | 1 task |
| User Story 2 (Dashboard) | T025-T032 | 8 | 1 task |
| User Story 3 (Responsive) | T033-T039 | 7 | 2 tasks |
| User Story 4 (Interactions) | T040-T046 | 7 | 2 tasks |
| User Story 5 (Design System) | T047-T052 | 6 | 1 task |
| Polish | T053-T059 | 7 | 3 tasks |
| **Total** | T001-T059 | **59** | **21 parallel** |

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- All components use CVA (class-variance-authority) for variant management
- All styling uses Tailwind CSS utility classes
- Mock data used for development - backend integration is separate feature
