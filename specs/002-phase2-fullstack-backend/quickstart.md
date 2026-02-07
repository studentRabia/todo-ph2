# Quickstart Guide: Phase-II Full-Stack Backend

**Feature:** 002-phase2-fullstack-backend
**Date:** 2026-01-08

---

## Prerequisites

- **Python 3.11+** - [Download](https://python.org)
- **Node.js 18+** - [Download](https://nodejs.org)
- **PostgreSQL** - Neon account recommended: [neon.tech](https://neon.tech)
- **Git** - For version control

## Project Structure After Implementation

```
todo-ph2/
├── backend/                 # FastAPI application (NEW)
│   ├── src/
│   ├── tests/
│   ├── requirements.txt
│   └── .env
├── frontend/                # Next.js application (existing)
│   ├── app/
│   ├── components/
│   └── .env.local
└── specs/                   # Feature specifications
```

---

## Quick Setup

### 1. Database Setup (Neon PostgreSQL)

1. Create a free account at [neon.tech](https://neon.tech)
2. Create a new project
3. Copy your connection string from the dashboard
4. Format: `postgresql://user:pass@ep-xxx.region.neon.tech/dbname?sslmode=require`

### 2. Backend Setup

```bash
# Navigate to backend directory (create if needed)
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
# Edit .env with your values

# Run the server
uvicorn src.main:app --reload --port 8000
```

### 3. Backend Environment Variables

Create `backend/.env`:

```env
# Database
DATABASE_URL=postgresql://user:pass@ep-xxx.region.neon.tech/dbname?sslmode=require

# JWT Configuration
JWT_SECRET=your-super-secret-key-at-least-32-characters-long
JWT_EXPIRATION_HOURS=24

# CORS
CORS_ORIGINS=http://localhost:3000

# Environment
ENVIRONMENT=development
```

### 4. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies (if not already done)
npm install

# Create .env.local file
echo "NEXT_PUBLIC_API_URL=http://localhost:8000" > .env.local

# Run development server
npm run dev
```

### 5. Frontend Environment Variables

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

---

## Verify Installation

### 1. Backend Health Check

```bash
curl http://localhost:8000/api/health
```

Expected response:
```json
{
  "success": true,
  "data": {
    "status": "healthy",
    "database": "connected",
    "version": "1.0.0"
  }
}
```

### 2. Swagger Documentation

Open [http://localhost:8000/docs](http://localhost:8000/docs) in your browser.

You should see the interactive API documentation with:
- Auth endpoints (register, login, me)
- Task endpoints (CRUD operations)
- Health check endpoint

### 3. Frontend

Open [http://localhost:3000](http://localhost:3000) in your browser.

- Login page should be accessible
- After login, dashboard should load tasks from API

---

## Required Dependencies

### Backend (requirements.txt)

```txt
fastapi>=0.109.0
uvicorn[standard]>=0.27.0
sqlmodel>=0.0.14
asyncpg>=0.29.0
python-jose[cryptography]>=3.3.0
passlib[bcrypt]>=1.7.4
pydantic[email]>=2.5.0
pydantic-settings>=2.1.0
python-dotenv>=1.0.0
```

### Frontend (already in package.json)

The frontend already has all required dependencies from Phase I.

New additions needed:
```json
{
  "dependencies": {
    // existing deps...
  }
}
```

No new frontend dependencies required. The existing `fetch` API is sufficient.

---

## Common Commands

### Backend

```bash
# Start development server
uvicorn src.main:app --reload --port 8000

# Run tests
pytest

# Format code
black src/ tests/

# Type checking
mypy src/
```

### Frontend

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Type checking
npm run type-check

# Lint
npm run lint
```

---

## API Endpoints Summary

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | No | Register new user |
| POST | `/api/auth/login` | No | Login and get JWT |
| GET | `/api/auth/me` | Yes | Get current user |
| GET | `/api/tasks` | Yes | List user's tasks |
| POST | `/api/tasks` | Yes | Create new task |
| GET | `/api/tasks/{id}` | Yes | Get task by ID |
| PATCH | `/api/tasks/{id}` | Yes | Update task |
| DELETE | `/api/tasks/{id}` | Yes | Delete task |
| GET | `/api/health` | No | Health check |

---

## Troubleshooting

### Backend Issues

**"ModuleNotFoundError: No module named 'src'"**
- Make sure you're running uvicorn from the `backend/` directory
- Or use: `uvicorn backend.src.main:app --reload`

**Database connection failed**
- Verify DATABASE_URL is correct
- Check Neon dashboard for connection status
- Ensure SSL is enabled (`?sslmode=require`)

**CORS errors**
- Verify CORS_ORIGINS includes your frontend URL
- Check that frontend is running on the expected port

### Frontend Issues

**API calls failing with network error**
- Ensure backend is running on port 8000
- Check NEXT_PUBLIC_API_URL is set correctly
- Verify no firewall blocking localhost connections

**Token not being sent**
- Check auth context is properly wrapping the app
- Verify token is stored after login
- Check browser console for any errors

---

## Development Workflow

1. **Start both servers** in separate terminals:
   ```bash
   # Terminal 1: Backend
   cd backend && uvicorn src.main:app --reload

   # Terminal 2: Frontend
   cd frontend && npm run dev
   ```

2. **Test API changes** using Swagger UI at `/docs`

3. **Test frontend integration** in browser at `localhost:3000`

4. **Check logs** in both terminal windows for errors

---

## Next Steps After Setup

1. Register a test user via Swagger UI or frontend
2. Login and copy the JWT token
3. Create some test tasks
4. Verify tasks appear in frontend dashboard
5. Test task completion toggle
6. Test task deletion with confirmation dialog

---

**Ready to implement!** Run `/sp.tasks` to generate implementation tasks.
