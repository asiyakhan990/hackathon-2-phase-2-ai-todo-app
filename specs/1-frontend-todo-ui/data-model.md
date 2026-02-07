# Data Model: Frontend for The Evolution of Todo - Phase II

## Core Entities

### Task
**Entity Name**: Task
**Fields**:
- `id`: string (unique identifier)
- `title`: string (required, max 255 characters)
- `description`: string | undefined (optional, max 1000 characters)
- `completed`: boolean (default: false)
- `created_at`: Date (timestamp)
- `updated_at`: Date (timestamp)

**Validation Rules**:
- `title` must be 1-255 characters
- `description` can be empty or 1-1000 characters
- `completed` is always boolean
- `created_at` is immutable after creation
- `updated_at` is updated on any modification

**Relationships**:
- Belongs to one User (via user_id foreign key on backend)

### User (for frontend session management)
**Entity Name**: User
**Fields**:
- `id`: string (unique identifier)
- `name`: string
- `email`: string
- `isLoggedIn`: boolean

**Validation Rules**:
- `email` must be valid email format
- `name` must be 1-255 characters
- `isLoggedIn` reflects session state

### API Response Types
**Entity Name**: ApiResponse
**Fields**:
- `data`: T | undefined (generic type for successful responses)
- `error`: string | undefined (error message for failed requests)
- `message`: string | undefined (user-friendly message)

**State Transitions**:
- Loading → Success/Failure
- Success → Idle
- Failure → Retry/Idle

### Form Validation States
**Entity Name**: FormState
**Fields**:
- `isValid`: boolean
- `errors`: Record<string, string>
- `isSubmitting`: boolean
- `submitSuccess`: boolean
- `submitError`: string | undefined

**Validation Rules**:
- `isValid` is computed from presence/absence of errors
- `errors` map field names to error messages
- `isSubmitting` prevents duplicate submissions
- `submitSuccess/submitError` provide feedback after submission

## State Management Patterns

### Task List State
**Purpose**: Track multiple tasks with loading/error states
**Fields**:
- `tasks`: Array<Task>
- `isLoading`: boolean
- `error`: string | undefined
- `hasLoaded`: boolean

### Individual Task State
**Purpose**: Track state of single task during operations
**Fields**:
- `task`: Task | undefined
- `isEditing`: boolean
- `isDeleting`: boolean
- `error`: string | undefined

### Authentication State
**Purpose**: Track user session and auth operations
**Fields**:
- `user`: User | undefined
- `isAuthenticated`: boolean
- `isLoading`: boolean
- `error`: string | undefined
- `token`: string | undefined

## TypeScript Interfaces

```typescript
export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface User {
  id: string;
  name: string;
  email: string;
  isLoggedIn: boolean;
}

export interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  message?: string;
}

export interface FormState {
  isValid: boolean;
  errors: Record<string, string>;
  isSubmitting: boolean;
  submitSuccess?: boolean;
  submitError?: string;
}

export interface TaskListState {
  tasks: Task[];
  isLoading: boolean;
  error?: string;
  hasLoaded: boolean;
}

export interface AuthState {
  user?: User;
  isAuthenticated: boolean;
  isLoading: boolean;
  error?: string;
  token?: string;
}
```

## Component Data Flows

### Task Creation Flow
1. User enters task data in form
2. Form validation checks inputs
3. API request sends task data to backend
4. On success: task added to local state, UI updated
5. On error: error message displayed

### Task Update Flow
1. User modifies task data in edit form
2. Form validation checks inputs
3. API request sends updated task data to backend
4. On success: task updated in local state, UI reflects changes
5. On error: error message displayed

### Task Deletion Flow
1. User confirms deletion in modal
2. API request sends delete command to backend
3. On success: task removed from local state, UI updated
4. On error: error message displayed

### Authentication Flow
1. User submits login credentials
2. Authentication API validates credentials
3. On success: session established, user redirected to dashboard
4. On error: error message displayed
5. Session state maintained across components