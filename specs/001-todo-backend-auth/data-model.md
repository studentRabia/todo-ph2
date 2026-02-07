# Data Model: Todo Backend with Authentication

## Entity: Task

### Fields
- **id**: Integer (Primary Key, Auto-generated)
  - Type: `int`, Primary Key
  - Auto-incrementing integer identifier for the task

- **user_id**: String (Indexed Foreign Reference)
  - Type: `str`, Indexed
  - Reference to Better Auth user ID
  - Used for enforcing user isolation

- **title**: String (1-200 characters)
  - Type: `str`, Length: 1-200 characters
  - Required field containing the task title

- **description**: Text (Optional, max 1000 characters)
  - Type: `Optional[str]`, Max length: 1000 characters
  - Optional detailed description of the task

- **completed**: Boolean
  - Type: `bool`, Default: `False`
  - Indicates whether the task is completed or pending

- **created_at**: DateTime
  - Type: `datetime`, Auto-generated
  - Timestamp of when the task was created

- **updated_at**: DateTime
  - Type: `datetime`, Auto-generated and updated
  - Timestamp of when the task was last modified

### Relationships
- **User**: One-to-many relationship with Better Auth users
  - Each user can have multiple tasks
  - Tasks are isolated by user_id

### Validation Rules
- Title must be between 1-200 characters (inclusive)
- Description must be max 1000 characters if provided
- User_id must match the authenticated user's ID for access
- Completed status can only be toggled by the task owner

### Indexes
- **user_id**: Index for efficient user-based queries
- **completed**: Index for status-based filtering
- **user_id + completed**: Composite index for combined filtering

## Entity: User (Reference Only)

### Fields
- **user_id**: String (Managed by Better Auth)
  - Type: `str`, Unique identifier
  - External reference managed by Better Auth
  - Used for linking tasks to users

### Notes
- User entity is managed externally by Better Auth
- Backend treats users as read-only identity references
- Only user_id is used for data isolation in backend operations
- No additional user data is stored in the backend

## State Transitions

### Task Completion
- **Initial State**: `completed = False`
- **Transition**: User toggles completion status via PATCH endpoint
- **Resulting State**: `completed = True` (if was false) or `completed = False` (if was true)
- **Validation**: Only the task owner can toggle completion status

## Access Control Rules

### User Isolation
- Each user can only access tasks with their own user_id
- JWT validation extracts user_id for comparison
- URL user_id parameters are ignored in favor of JWT user_id
- Attempting to access another user's tasks results in 403 Forbidden

### Authentication Enforcement
- All operations require valid JWT token
- Invalid tokens result in 401 Unauthorized
- Expired tokens result in 401 Unauthorized
- Malformed tokens result in 401 Unauthorized