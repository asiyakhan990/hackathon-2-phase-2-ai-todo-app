# Data Model: Backend API with Authentication

**Feature**: Backend API with Authentication
**Date**: February 06, 2026
**Version**: 1.0

## Entity: User

### Attributes
- `id: str` (Primary Key)
  - Description: Unique identifier for the user, compatible with Better Auth JWT format
  - Constraints: Required, unique, matches JWT sub claim format
  - Example: "user_abc123def456"

- `email: str` (Optional)
  - Description: User's email address from Better Auth
  - Constraints: Optional, follows email format
  - Example: "user@example.com"

- `name: str` (Optional)
  - Description: User's display name from Better Auth
  - Constraints: Optional, max 255 characters
  - Example: "John Doe"

- `created_at: datetime`
  - Description: Timestamp when the user record was created
  - Constraints: Auto-generated on creation
  - Example: "2026-01-01T10:00:00Z"

- `updated_at: datetime`
  - Description: Timestamp when the user record was last updated
  - Constraints: Auto-generated on updates
  - Example: "2026-01-01T10:00:00Z"

### Relationships
- One-to-many with Task entity (one user can have many tasks)

### Indexes
- Primary index on `id`
- Index on `email` if searching by email is needed

## Entity: Task

### Attributes
- `id: int` (Primary Key)
  - Description: Unique identifier for the task
  - Constraints: Auto-incrementing integer, required
  - Example: 1

- `user_id: str` (Foreign Key)
  - Description: Reference to the user who owns this task
  - Constraints: Required, references User.id
  - Example: "user_abc123def456"

- `title: str`
  - Description: Title of the task
  - Constraints: Required, max 255 characters
  - Example: "Complete project documentation"

- `description: str | None`
  - Description: Optional detailed description of the task
  - Constraints: Optional, max 1000 characters
  - Example: "Write comprehensive documentation for the new API endpoints"

- `completed: bool`
  - Description: Whether the task has been completed
  - Constraints: Required, default False
  - Example: False

- `created_at: datetime`
  - Description: Timestamp when the task was created
  - Constraints: Auto-generated on creation
  - Example: "2026-01-01T10:00:00Z"

- `updated_at: datetime`
  - Description: Timestamp when the task was last updated
  - Constraints: Auto-generated on updates
  - Example: "2026-01-01T10:00:00Z"

### Relationships
- Many-to-one with User entity (many tasks belong to one user)

### Indexes
- Primary index on `id`
- Index on `user_id` for efficient user-based queries
- Index on `completed` for efficient status-based filtering
- Composite index on `(user_id, completed)` for optimized combined queries

## Validation Rules

### User Entity
- User.id must match the format of Better Auth user IDs
- Email, if provided, must be a valid email format
- All required fields must be present during creation

### Task Entity
- Task.title must be between 1 and 255 characters
- Task.description, if provided, must be max 1000 characters
- Task.user_id must reference an existing User
- Task.completed must be a boolean value

## State Transitions

### Task Completion State
- Default state: `completed = False`
- State transition: `completed = False` → `completed = True` (when task is marked complete)
- State transition: `completed = True` → `completed = False` (when task is marked incomplete)

## Data Integrity Constraints

### Foreign Key Constraints
- Task.user_id must reference an existing User.id
- Cascading delete is disabled to maintain data integrity

### Security Constraints
- All queries must filter by user_id to enforce data isolation
- Cross-user data access is prohibited through application logic