# Quickstart Guide: Todo Backend with Authentication

## Prerequisites

- Python 3.11+
- pip package manager
- Neon Serverless PostgreSQL account
- Better Auth shared secret (BETTER_AUTH_SECRET)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd <repository-name>
```

2. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

## Configuration

Create a `.env` file in the project root:

```env
BETTER_AUTH_SECRET=your_better_auth_secret_here
DATABASE_URL=your_neon_postgresql_connection_string
ENVIRONMENT=development
LOG_LEVEL=INFO
```

## Running the Application

1. Start the development server:
```bash
uvicorn src.main:app --reload --host 0.0.0.0 --port 8000
```

2. The API will be available at: `http://localhost:8000`

3. API documentation will be available at: `http://localhost:8000/docs`

## Environment Variables

- `BETTER_AUTH_SECRET`: Shared secret for JWT verification with Better Auth
- `DATABASE_URL`: Connection string for Neon PostgreSQL database
- `ENVIRONMENT`: Set to "development", "staging", or "production"
- `LOG_LEVEL`: Logging level (DEBUG, INFO, WARNING, ERROR)

## Testing the API

Once running, you can test the API using curl or a tool like Postman:

```bash
# Example: Get tasks (requires valid JWT token)
curl -H "Authorization: Bearer <valid_jwt_token>" \
     http://localhost:8000/api/user123/tasks
```

## Database Setup

1. Make sure your Neon PostgreSQL database is created
2. Run the initial migration (when implemented):
```bash
# This command will be available once migration system is implemented
```

## Development Commands

- Run tests: `pytest`
- Format code: `black .`
- Lint code: `flake8 .`
- Check types: `mypy .`

## API Endpoints Overview

- `GET /api/{user_id}/tasks` - List user's tasks
- `POST /api/{user_id}/tasks` - Create a new task
- `GET /api/{user_id}/tasks/{id}` - Get specific task
- `PUT /api/{user_id}/tasks/{id}` - Update task
- `DELETE /api/{user_id}/tasks/{id}` - Delete task
- `PATCH /api/{user_id}/tasks/{id}/complete` - Toggle completion status

## Security Notes

- All endpoints require JWT authentication
- User ID in URL path is ignored; only JWT user ID is used for authorization
- Cross-user data access is prevented
- Invalid/expired tokens return 401 Unauthorized
- Unauthorized access attempts return 403 Forbidden