# Quickstart: Phase-II Frontend UI

**Feature**: 001-frontend-ui
**Date**: 2026-01-08
**Purpose**: Development setup and validation guide

---

## Prerequisites

| Requirement | Version | Check Command |
|-------------|---------|---------------|
| Node.js | 20+ | `node --version` |
| npm | 10+ | `npm --version` |
| Git | 2.40+ | `git --version` |

---

## Quick Start (5 minutes)

### 1. Navigate to Frontend

```bash
cd frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment

```bash
# Copy environment template
cp .env.example .env.local

# Edit .env.local with your settings:
# NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 4. Start Development Server

```bash
npm run dev
```

### 5. Open Application

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `NEXT_PUBLIC_API_URL` | Yes | `http://localhost:8000` | Backend API base URL |

### .env.local Example

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:8000
```

---

## Development Workflow

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server (port 3000) |
| `npm run build` | Build production bundle |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run format` | Format code with Prettier |

### Development URLs

| URL | Description |
|-----|-------------|
| http://localhost:3000 | Application root (redirects based on auth) |
| http://localhost:3000/login | Login page |
| http://localhost:3000/signup | Registration page |
| http://localhost:3000/tasks | Task dashboard (requires auth) |
| http://localhost:3000/profile | User profile (requires auth) |

---

## Validation Checklist

Run through this checklist after setup to verify everything works.

### 1. Development Server

- [ ] `npm run dev` starts without errors
- [ ] Console shows "Ready in Xs"
- [ ] No TypeScript errors in terminal

### 2. Page Loads

- [ ] http://localhost:3000 loads (redirects to /login)
- [ ] http://localhost:3000/login shows login form
- [ ] http://localhost:3000/signup shows registration form

### 3. Styling

- [ ] Inter font is loaded (check Network tab)
- [ ] Tailwind CSS styles are applied
- [ ] Buttons have correct indigo color (#4F46E5)
- [ ] No unstyled HTML elements visible

### 4. Responsive Design

- [ ] Mobile view (375px) displays correctly
- [ ] Tablet view (768px) displays correctly
- [ ] Desktop view (1440px) displays correctly
- [ ] No horizontal scrolling at any width

### 5. Form Validation

- [ ] Empty email shows "Email is required"
- [ ] Invalid email shows "Please enter a valid email address"
- [ ] Short password shows "Password must be at least 8 characters"
- [ ] All form fields have visible labels

### 6. API Integration (Requires Backend Running)

- [ ] Login with valid credentials redirects to /tasks
- [ ] Login with invalid credentials shows error
- [ ] Tasks load on dashboard
- [ ] Task creation works
- [ ] Task completion toggle works
- [ ] Logout clears session and redirects to /login

---

## Backend Integration

### Start Backend First

```bash
# In separate terminal
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn src.main:app --reload
```

Backend will be available at http://localhost:8000

### Verify Connection

```bash
# Test backend health
curl http://localhost:8000/api/health
# Expected: {"success":true,"data":{"status":"healthy",...}}
```

---

## Troubleshooting

### Port 3000 Already in Use

```bash
# Find process using port
lsof -i :3000  # macOS/Linux
netstat -ano | findstr :3000  # Windows

# Or use different port
npm run dev -- -p 3001
```

### Styling Not Loading

1. Clear browser cache
2. Delete `.next` folder and restart
3. Verify `tailwind.config.ts` content paths

```bash
rm -rf .next
npm run dev
```

### API Connection Failed

1. Verify backend is running
2. Check `NEXT_PUBLIC_API_URL` in `.env.local`
3. Check browser console for CORS errors
4. Verify backend CORS settings allow localhost:3000

### TypeScript Errors

```bash
# Clear TypeScript cache
rm -rf node_modules/.cache
npm run build
```

---

## Project Structure

```
frontend/
├── app/                    # Next.js App Router
│   ├── (auth)/             # Auth route group (login, signup)
│   ├── (dashboard)/        # Dashboard route group (tasks, profile)
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home (redirect)
│   └── globals.css         # Global styles
├── components/
│   ├── ui/                 # Base UI components
│   ├── forms/              # Form components
│   ├── tasks/              # Task-related components
│   └── layout/             # Layout components
├── lib/
│   ├── api.ts              # API client
│   ├── utils.ts            # Utility functions
│   └── validations.ts      # Zod schemas
├── hooks/
│   └── use-auth.ts         # Auth context hook
├── contexts/
│   └── auth-context.tsx    # Auth provider
├── types/
│   └── index.ts            # TypeScript types
├── .env.local              # Environment variables (create this)
├── tailwind.config.ts      # Tailwind configuration
└── package.json            # Dependencies
```

---

## Next Steps After Setup

1. Review spec.md for feature requirements
2. Review data-model.md for state management
3. Review contracts/frontend-api-client.ts for API types
4. Run `/sp.tasks` to generate implementation tasks
5. Begin implementation with Task T001
