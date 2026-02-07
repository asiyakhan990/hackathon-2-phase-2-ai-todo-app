# Backend API Specification: FastAPI Todo Application

**Version**: v1.0
**Date**: January 01, 2026
**Status**: Production Ready
**Target Audience**: Backend Engineers implementing the FastAPI backend

## Metadata

- **Technology Stack**: Python FastAPI, SQLModel, asyncpg, python-jose/cryptography, pydantic
- **Architecture**: RESTful API with JWT-based authentication
- **Database**: Neon PostgreSQL with async SQLModel integration
- **Security Model**: JWT token validation with user isolation
- **Concurrency**: Fully asynchronous implementation using async/await

## Security & Authentication Flow

The backend implements a robust security model using JWT tokens issued by Better Auth to ensure secure, multi-user isolation:

1. **Token Extraction**: Extract Bearer token from Authorization header on all protected endpoints
2. **Signature Verification**: Validate token signature using BETTER_AUTH_SECRET with HS256 algorithm
3. **Payload Decoding**: Decode JWT payload to extract user_id from 'sub' claim
4. **Path Validation**: Compare extracted user_id with {user_id} in URL path - return 403 Forbidden if mismatch
5. **Dependency Injection**: Inject authenticated user identity into route dependencies for business logic
6. **Query Filtering**: All database queries must be filtered by authenticated user_id to prevent cross-user access

## Environment Variables

The following environment variables must be configured for proper operation:

```
BETTER_AUTH_SECRET=91SDmVoReYHrS5f2E85L2AKuvdTOjeUk
BETTER_AUTH_URL=http://localhost:3000
NEON_DATABASE_URL=postgresql://neondb_owner:npg_rvBko2zIKOT7@ep-polished-butterfly-a78iwurb-pooler.ap-southeast-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require
```

These values must be loaded at application startup and validated for presence.

## Database Schema & Models

### User Model
- **Table Name**: `users`
- **Primary Key**: `id: str` (compatible with Better Auth user IDs)
- **Fields**: `email: str`, `name: str`, `created_at: datetime`, `updated_at: datetime`
- **Indexes**: Primary key index on `id`

### Task Model
- **Table Name**: `tasks`
- **Primary Key**: `id: int` (auto-incrementing integer)
- **Foreign Key**: `user_id: str` (references users.id)
- **Fields**:
  - `title: str` (required, max 255 characters)
  - `description: str | None` (optional, max 1000 characters)
  - `completed: bool` (default False)
  - `created_at: datetime` (auto-populated)
  - `updated_at: datetime` (auto-updated on changes)
- **Indexes**:
  - Index on `user_id` for efficient user-based queries
  - Index on `completed` for efficient status-based filtering
  - Composite index on `(user_id, completed)` for optimized combined queries

### Relationships
- Tasks have a foreign key relationship to Users
- Cascade delete not enabled to preserve data integrity
- All queries must include WHERE clause filtering by user_id

## JWT Middleware Implementation

The authentication middleware follows this implementation pattern:

```python
async def verify_jwt_token(authorization: str = Header(...)) -> dict:
    """
    Extract, verify, and decode JWT token from Authorization header.
    Returns decoded user claims or raises HTTPException.
    """
    # Extract Bearer token
    # Verify signature using BETTER_AUTH_SECRET
    # Decode payload and return user claims
    # Raise 401 for invalid/expired tokens
```

```python
async def verify_user_match(decoded_token: dict = Depends(verify_jwt_token), user_id: str = Path(...)) -> str:
    """
    Verify that token's user_id matches the URL's user_id parameter.
    Raises 403 if mismatch.
    """
    # Compare decoded_token['sub'] with user_id parameter
    # Return user_id if match, raise 403 if mismatch
```

## API Client Contract Alignment

All API endpoints align with frontend expectations as defined in the API contract:

- Base path: `/api/`
- Response format: JSON objects
- Authentication: Bearer token in Authorization header
- Error responses: Standard HTTP error codes with descriptive JSON bodies
- Request bodies: JSON format for POST/PUT/PATCH operations

## API Endpoints - Full Details

### GET /api/{user_id}/tasks
- **Method**: GET
- **Authentication**: Required (JWT Bearer token)
- **Authorization**: User must own the requested resource
- **Path Parameters**: `{user_id: str}` - authenticated user's ID
- **Query Parameters**:
  - `status: str` (optional) - Values: "all" (default), "pending", "completed"
- **Request Body**: None
- **Response**: `List[TaskResponse]`
- **Success Codes**: 200 OK
- **Error Codes**: 401 (Unauthorized), 403 (Forbidden), 422 (Validation Error)
- **Example Request**: `GET /api/user123/tasks?status=pending`
- **Example Response**:
```json
[
  {
    "id": 1,
    "user_id": "user123",
    "title": "Complete project",
    "description": "Finish the important project",
    "completed": false,
    "created_at": "2026-01-01T10:00:00Z",
    "updated_at": "2026-01-01T10:00:00Z"
  }
]
```

### POST /api/{user_id}/tasks
- **Method**: POST
- **Authentication**: Required (JWT Bearer token)
- **Authorization**: User must match {user_id} in path
- **Path Parameters**: `{user_id: str}` - authenticated user's ID
- **Request Body**: `CreateTaskRequest`
- **Response**: `TaskResponse`
- **Success Codes**: 201 Created
- **Error Codes**: 401 (Unauthorized), 403 (Forbidden), 422 (Validation Error)
- **Request Schema**:
```json
{
  "title": "string (required, max 255)",
  "description": "string (optional, max 1000)"
}
```
- **Example Request**:
```json
{
  "title": "New task",
  "description": "Description of the new task"
}
```
- **Example Response**:
```json
{
  "id": 5,
  "user_id": "user123",
  "title": "New task",
  "description": "Description of the new task",
  "completed": false,
  "created_at": "2026-01-01T10:00:00Z",
  "updated_at": "2026-01-01T10:00:00Z"
}
```

### GET /api/{user_id}/tasks/{id}
- **Method**: GET
- **Authentication**: Required (JWT Bearer token)
- **Authorization**: User must own the requested task
- **Path Parameters**: `{user_id: str}`, `{id: int}`
- **Request Body**: None
- **Response**: `TaskResponse`
- **Success Codes**: 200 OK
- **Error Codes**: 401 (Unauthorized), 403 (Forbidden), 404 (Not Found), 422 (Validation Error)
- **Example Request**: `GET /api/user123/tasks/5`
- **Example Response**:
```json
{
  "id": 5,
  "user_id": "user123",
  "title": "New task",
  "description": "Description of the new task",
  "completed": false,
  "created_at": "2026-01-01T10:00:00Z",
  "updated_at": "2026-01-01T10:00:00Z"
}
```

### PUT /api/{user_id}/tasks/{id}
- **Method**: PUT
- **Authentication**: Required (JWT Bearer token)
- **Authorization**: User must own the task
- **Path Parameters**: `{user_id: str}`, `{id: int}`
- **Request Body**: `UpdateTaskRequest`
- **Response**: `TaskResponse`
- **Success Codes**: 200 OK
- **Error Codes**: 401 (Unauthorized), 403 (Forbidden), 404 (Not Found), 422 (Validation Error)
- **Request Schema**:
```json
{
  "title": "string (required, max 255)",
  "description": "string (optional, max 1000)",
  "completed": "boolean (required)"
}
```
- **Example Request**:
```json
{
  "title": "Updated task",
  "description": "Updated description",
  "completed": true
}
```

### DELETE /api/{user_id}/tasks/{id}
- **Method**: DELETE
- **Authentication**: Required (JWT Bearer token)
- **Authorization**: User must own the task
- **Path Parameters**: `{user_id: str}`, `{id: int}`
- **Request Body**: None
- **Response**: Empty response body
- **Success Codes**: 204 No Content
- **Error Codes**: 401 (Unauthorized), 403 (Forbidden), 404 (Not Found), 422 (Validation Error)

### PATCH /api/{user_id}/tasks/{id}/complete
- **Method**: PATCH
- **Authentication**: Required (JWT Bearer token)
- **Authorization**: User must own the task
- **Path Parameters**: `{user_id: str}`, `{id: int}`
- **Request Body**: `ToggleCompleteRequest`
- **Response**: `TaskResponse`
- **Success Codes**: 200 OK
- **Error Codes**: 401 (Unauthorized), 403 (Forbidden), 404 (Not Found), 422 (Validation Error)
- **Request Schema**:
```json
{
  "completed": "boolean (required)"
}
```
- **Example Request**:
```json
{
  "completed": true
}
```

## Response Models

### TaskResponse
```json
{
  "id": "integer",
  "user_id": "string",
  "title": "string",
  "description": "string | null",
  "completed": "boolean",
  "created_at": "ISO 8601 datetime string",
  "updated_at": "ISO 8601 datetime string"
}
```

### CreateTaskRequest
```json
{
  "title": "string (required, min 1 char, max 255 chars)",
  "description": "string (optional, max 1000 chars)"
}
```

### UpdateTaskRequest
```json
{
  "title": "string (required, min 1 char, max 255 chars)",
  "description": "string (optional, max 1000 chars)",
  "completed": "boolean (required)"
}
```

### ToggleCompleteRequest
```json
{
  "completed": "boolean (required)"
}
```

## Dependency Injection

The application uses FastAPI's dependency injection system:

- **get_async_session**: Provides async SQLModel session for database operations
- **verify_jwt_token**: Authenticates user and returns decoded token claims
- **verify_user_match**: Ensures token user matches URL parameter
- **get_current_user**: Combines authentication and authorization checks

Dependencies are applied at the router or route level as appropriate.

## Error Handling & Validation

### HTTP Error Codes
- **200**: Successful GET, PUT, PATCH operations
- **201**: Successful POST operation
- **204**: Successful DELETE operation
- **400**: Bad Request (malformed request)
- **401**: Unauthorized (invalid/missing token)
- **403**: Forbidden (token valid but user mismatch)
- **404**: Not Found (resource does not exist)
- **422**: Unprocessable Entity (validation error)

### Error Response Format
```json
{
  "detail": "Descriptive error message"
}
```

### Validation Requirements
- All string fields have maximum length validation
- Required fields are enforced at the Pydantic model level
- Path parameters are validated for correct types
- Request bodies undergo schema validation
- Cross-user access attempts are blocked with 403

## Async Best Practices

### Database Operations
- Use async SQLAlchemy engine with asyncpg driver
- Implement async session management
- Utilize await for all database operations
- Leverage connection pooling for performance

### Route Handlers
- All route functions must be async def
- Use await when calling database operations
- Handle concurrent requests efficiently
- Implement proper error handling in async context

### Session Management
- Dependency yields async session context manager
- Automatic cleanup of connections
- Proper transaction handling
- Connection pooling for optimal performance

## Testing Scenarios

### Authentication Tests
- Valid token succeeds, invalid token fails
- Token user matches URL user (success), mismatch (403)
- Missing authorization header (401)
- Expired token handling (401)

### CRUD Operation Tests
- Create task with valid data (201)
- Read all user's tasks (200)
- Read single task by ID (200)
- Update task with valid data (200)
- Delete task (204)
- Access non-existent task (404)

### Data Isolation Tests
- User A cannot access User B's tasks (403/404)
- Filter queries by authenticated user_id
- Path validation prevents user ID spoofing
- Cross-user data leakage prevention

### Validation Tests
- Title required, description optional
- String length limits enforced
- Invalid data returns 422
- Type validation for path parameters

## Acceptance Criteria

### Functional Acceptance
- [ ] All API endpoints return expected responses
- [ ] JWT authentication works for all protected routes
- [ ] User isolation prevents cross-user access
- [ ] CRUD operations function correctly for all scenarios
- [ ] Database persistence works reliably with SQLModel

### Security Acceptance
- [ ] Valid tokens grant access, invalid tokens deny access
- [ ] User ID in token matches URL parameter validation
- [ ] No cross-user data leakage occurs
- [ ] Appropriate HTTP status codes returned for all scenarios
- [ ] Input validation prevents injection attacks

### Performance Acceptance
- [ ] All endpoints respond within 500ms under normal load
- [ ] Concurrent user requests handled without issues
- [ ] Database queries optimized with proper indexing
- [ ] Connection pooling utilized efficiently
- [ ] Memory usage remains stable under load

### Integration Acceptance
- [ ] Frontend API calls succeed with proper responses
- [ ] Authentication flow integrates with Better Auth
- [ ] Error handling provides clear messages to frontend
- [ ] Response schemas match frontend expectations
- [ ] All CRUD operations work end-to-end