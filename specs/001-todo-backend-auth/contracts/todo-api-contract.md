# API Contract: Todo Backend with Authentication

## Base URL
```
https://api.example.com/api
```

## Authentication
All endpoints require a valid JWT token in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

## Common Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Optional message"
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Error description"
  }
}
```

## Endpoints

### 1. List Tasks
**GET** `/api/{user_id}/tasks`

#### Description
Retrieve all tasks for the authenticated user with optional filtering.

#### Path Parameters
- `user_id`: User ID from JWT token (path parameter ignored for security)

#### Query Parameters
- `status` (optional): Filter by completion status
  - Values: `all`, `pending`, `completed`
  - Default: `all`

#### Headers
- `Authorization`: Bearer <jwt_token>

#### Responses
- `200 OK`: Successfully retrieved tasks
  ```json
  {
    "success": true,
    "data": {
      "tasks": [
        {
          "id": 1,
          "user_id": "user_abc123",
          "title": "Task title",
          "description": "Task description",
          "completed": false,
          "created_at": "2023-01-01T00:00:00Z",
          "updated_at": "2023-01-01T00:00:00Z"
        }
      ]
    }
  }
  ```
- `401 Unauthorized`: Invalid or missing JWT token
- `403 Forbidden`: User ID mismatch between JWT and path parameter

### 2. Create Task
**POST** `/api/{user_id}/tasks`

#### Description
Create a new task for the authenticated user.

#### Path Parameters
- `user_id`: User ID from JWT token (path parameter ignored for security)

#### Headers
- `Authorization`: Bearer <jwt_token>
- `Content-Type`: application/json

#### Request Body
```json
{
  "title": "Task title (1-200 chars)",
  "description": "Optional task description (max 1000 chars)"
}
```

#### Responses
- `201 Created`: Task successfully created
  ```json
  {
    "success": true,
    "data": {
      "id": 1,
      "user_id": "user_abc123",
      "title": "Task title",
      "description": "Task description",
      "completed": false,
      "created_at": "2023-01-01T00:00:00Z",
      "updated_at": "2023-01-01T00:00:00Z"
    }
  }
  ```
- `400 Bad Request`: Invalid input data
- `401 Unauthorized`: Invalid or missing JWT token
- `403 Forbidden`: User ID mismatch between JWT and path parameter

### 3. Get Task Details
**GET** `/api/{user_id}/tasks/{id}`

#### Description
Retrieve details of a specific task owned by the authenticated user.

#### Path Parameters
- `user_id`: User ID from JWT token (path parameter ignored for security)
- `id`: Task ID

#### Headers
- `Authorization`: Bearer <jwt_token>

#### Responses
- `200 OK`: Task details retrieved successfully
  ```json
  {
    "success": true,
    "data": {
      "id": 1,
      "user_id": "user_abc123",
      "title": "Task title",
      "description": "Task description",
      "completed": false,
      "created_at": "2023-01-01T00:00:00Z",
      "updated_at": "2023-01-01T00:00:00Z"
    }
  }
  ```
- `401 Unauthorized`: Invalid or missing JWT token
- `403 Forbidden`: User ID mismatch or task not owned by user
- `404 Not Found`: Task does not exist

### 4. Update Task
**PUT** `/api/{user_id}/tasks/{id}`

#### Description
Update the title and/or description of a specific task owned by the authenticated user.

#### Path Parameters
- `user_id`: User ID from JWT token (path parameter ignored for security)
- `id`: Task ID

#### Headers
- `Authorization`: Bearer <jwt_token>
- `Content-Type`: application/json

#### Request Body
```json
{
  "title": "Updated task title (1-200 chars)",
  "description": "Updated task description (max 1000 chars)"
}
```

#### Responses
- `200 OK`: Task updated successfully
  ```json
  {
    "success": true,
    "data": {
      "id": 1,
      "user_id": "user_abc123",
      "title": "Updated task title",
      "description": "Updated task description",
      "completed": false,
      "created_at": "2023-01-01T00:00:00Z",
      "updated_at": "2023-01-02T00:00:00Z"
    }
  }
  ```
- `400 Bad Request`: Invalid input data
- `401 Unauthorized`: Invalid or missing JWT token
- `403 Forbidden`: User ID mismatch or task not owned by user
- `404 Not Found`: Task does not exist

### 5. Delete Task
**DELETE** `/api/{user_id}/tasks/{id}`

#### Description
Delete a specific task owned by the authenticated user.

#### Path Parameters
- `user_id`: User ID from JWT token (path parameter ignored for security)
- `id`: Task ID

#### Headers
- `Authorization`: Bearer <jwt_token>

#### Responses
- `200 OK`: Task deleted successfully
  ```json
  {
    "success": true,
    "message": "Task deleted successfully"
  }
  ```
- `401 Unauthorized`: Invalid or missing JWT token
- `403 Forbidden`: User ID mismatch or task not owned by user
- `404 Not Found`: Task does not exist

### 6. Toggle Task Completion
**PATCH** `/api/{user_id}/tasks/{id}/complete`

#### Description
Toggle the completion status of a specific task owned by the authenticated user.

#### Path Parameters
- `user_id`: User ID from JWT token (path parameter ignored for security)
- `id`: Task ID

#### Headers
- `Authorization`: Bearer <jwt_token>

#### Responses
- `200 OK`: Task completion status updated successfully
  ```json
  {
    "success": true,
    "data": {
      "id": 1,
      "user_id": "user_abc123",
      "title": "Task title",
      "description": "Task description",
      "completed": true,
      "created_at": "2023-01-01T00:00:00Z",
      "updated_at": "2023-01-02T00:00:00Z"
    }
  }
  ```
- `401 Unauthorized`: Invalid or missing JWT token
- `403 Forbidden`: User ID mismatch or task not owned by user
- `404 Not Found`: Task does not exist

## Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| AUTH_001 | 401 | Invalid or missing JWT token |
| AUTH_002 | 403 | User access forbidden |
| VALIDATION_001 | 400 | Invalid input data |
| RESOURCE_001 | 404 | Resource not found |
| SERVER_001 | 500 | Internal server error |

## Security Requirements

1. All endpoints require JWT token validation
2. Path user_id is ignored; JWT user_id is used for all operations
3. Cross-user access is prevented at the database level
4. Input validation is enforced for all request bodies
5. Proper HTTP status codes are returned for all scenarios