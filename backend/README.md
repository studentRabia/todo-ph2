# Todo Backend API

A secure and scalable todo backend API with JWT authentication and user isolation built with FastAPI, SQLModel, and Neon PostgreSQL.

## Features

- JWT-based authentication with Better Auth integration
- User isolation - users can only access their own tasks
- Full CRUD operations for todo tasks
- Task completion toggling
- Filtering by completion status
- Comprehensive error handling
- OpenAPI documentation with JWT authentication support
- Production-ready configuration

## Tech Stack

- **FastAPI**: Modern, fast web framework for building APIs with Python
- **SQLModel**: SQL databases in Python, with Python types
- **PostgreSQL**: Powerful, open-source object-relational database (Neon serverless)
- **PyJWT**: JSON Web Token implementation for Python
- **Alembic**: Database migration tool

## API Endpoints

All endpoints require JWT authentication in the `Authorization` header as a Bearer token.

### Task Management

- `GET /api/{user_id}/tasks` - Get all tasks for a user (with optional completion filter)
- `POST /api/{user_id}/tasks` - Create a new task for a user
- `GET /api/{user_id}/tasks/{task_id}` - Get a specific task
- `PUT /api/{user_id}/tasks/{task_id}` - Update a specific task
- `DELETE /api/{user_id}/tasks/{task_id}` - Delete a specific task
- `PATCH /api/{user_id}/tasks/{task_id}/complete` - Toggle task completion status

### Health Check

- `GET /` - Root endpoint
- `GET /health` - Health check endpoint

## Environment Variables

Create a `.env` file in the backend root directory:

```env
# Database Configuration
NEON_DB_URL=postgresql://username:password@ep-xxx.region.provider.neon.tech/dbname?sslmode=require

# Authentication Secret
BETTER_AUTH_SECRET=your-super-secret-jwt-key-here-make-it-long-and-random

# Allowed Origins for CORS (comma-separated)
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001,https://yourdomain.com

# Environment (development, staging, production)
ENVIRONMENT=development

# Log Level
LOG_LEVEL=INFO
```

## Installation

1. Clone the repository
2. Navigate to the backend directory
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Set up environment variables in `.env` file
5. Run the application:
   ```bash
   uvicorn src.main:app --reload
   ```

## Running the Application

```bash
uvicorn src.main:app --host 0.0.0.0 --port 8000 --reload
```

The API will be available at `http://localhost:8000` with interactive documentation at `http://localhost:8000/docs`.

## Database Migrations

This project uses Alembic for database migrations:

1. To create a new migration:
   ```bash
   alembic revision --autogenerate -m "migration message"
   ```

2. To apply migrations:
   ```bash
   alembic upgrade head
   ```

## Security Features

- JWT token validation with expiration checking
- User ID verification to prevent cross-user access
- Input validation for all request parameters
- Proper error responses (401, 403, 404)
- Secure password hashing (via Better Auth)

## Error Handling

The API returns appropriate HTTP status codes:
- `200`: Success
- `201`: Created
- `400`: Bad Request (validation errors)
- `401`: Unauthorized (invalid/missing token)
- `403`: Forbidden (cross-user access attempts)
- `404`: Not Found (resource not found)
- `500`: Internal Server Error