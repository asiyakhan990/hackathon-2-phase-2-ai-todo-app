# Implementation Plan: Backend API with Authentication

**Feature**: Backend API with Authentication
**Branch**: 1-backend-api-auth
**Created**: February 06, 2026
**Status**: In Progress
**Author**: Claude Code

## Technical Context

### Problem Statement
Implement a secure, production-ready FastAPI backend for the todo application that provides JWT-based authentication, multi-user isolation, and CRUD operations for todo items with persistent storage in Neon PostgreSQL.

### Solution Overview
Build a FastAPI application with JWT authentication middleware, SQLModel-based database models, and RESTful API endpoints that enforce strict user isolation while maintaining high performance and security standards.

### Architecture Decision Summary
- **JWT Library**: pyjwt for simplicity and speed with HS256 algorithm (as specified in requirements)
- **Database URL**: Rename provided Neon URL to standard DATABASE_URL for SQLModel compatibility
- **User Model Strategy**: Define lightweight User model with id: str as PK for future expansion while maintaining Better Auth compatibility
- **Error Response Format**: Standardized { "detail": "message" } with appropriate status codes
- **Route Organization**: Single tasks router for simplicity with clear separation of concerns
- **Session Management**: Per-request async session dependency following FastAPI best practices

### Technology Stack
- **Framework**: FastAPI (Python 3.9+)
- **Database ORM**: SQLModel with asyncpg driver
- **Authentication**: pyjwt for JWT token handling
- **Database**: Neon PostgreSQL (serverless)
- **Environment Management**: python-dotenv for config loading
- **Validation**: Pydantic for request/response models

### Unknowns (NEEDS CLARIFICATION)
- None - all unknowns resolved through research phase

## Constitution Check

### Compliance Verification
- ✅ **Spec-First Development**: Following the approved v1_backend.spec.md specification
- ✅ **Security by Design**: Implementing JWT authentication and user isolation as required
- ✅ **Agentic Development**: All implementation through Claude Code agents
- ✅ **Type Safety and Modularity**: Using SQLModel with proper typing
- ✅ **API Contract First**: Aligning endpoints with frontend API expectations
- ✅ **Layered Monorepo Structure**: Organizing backend in separate directory

### Potential Violations
None identified - all planned implementations comply with constitution requirements.

### Gate Status
- ✅ **GATE 1**: Feature specification exists and approved
- ✅ **GATE 2**: Architecture decisions documented
- ✅ **GATE 3**: Constitution compliance verified
- ✅ **GATE 4**: Technology stack aligned with constitution

## Phase 0: Research & Resolution

### Research Tasks

#### Task 0.1: Determine Optimal Backend Directory Structure
**Objective**: Establish proper directory structure for the FastAPI backend that follows best practices and aligns with the monorepo structure.

**Research**:
- Standard FastAPI project structure with SQLModel
- Integration with existing monorepo structure
- Separation of concerns for models, routes, dependencies, utils

**Resolution**: Create a `backend/` directory with subdirectories for models, routes, dependencies, utils, and core application files.

#### Task 0.2: Define Complete Technical Requirements
**Objective**: Gather all necessary technical details not covered in the initial spec to ensure comprehensive implementation.

**Research**:
- Environment variable loading mechanism
- Database initialization and migration strategy
- Startup/shutdown event handlers
- Configuration management approach

**Resolution**: Use python-dotenv for env loading, create database on startup if needed, and implement proper FastAPI lifecycle events.

#### Task 0.3: Security Best Practices Investigation
**Objective**: Ensure implementation follows security best practices beyond the basic JWT validation.

**Research**:
- Additional security headers
- Rate limiting strategies
- Input sanitization requirements
- Audit logging for security events

**Resolution**: Implement basic security headers, plan for rate limiting middleware, and establish audit logging patterns.

### Decision Log

#### Decision: JWT Library Selection
- **Chosen**: pyjwt
- **Rationale**: Simpler to use than python-jose, well-maintained, native HS256 support, smaller dependency footprint
- **Alternatives Considered**: python-jose[cryptography], authlib
- **Impact**: Minimal performance difference, easier maintenance

#### Decision: Database Session Management
- **Chosen**: Per-request async session dependency
- **Rationale**: Follows FastAPI best practices, ensures proper cleanup, handles async correctly
- **Alternatives Considered**: Global session, connection pooling at app level
- **Impact**: Better resource management, prevents connection leaks

#### Decision: Error Handling Approach
- **Chosen**: Standardized FastAPI HTTPExceptions with consistent JSON format
- **Rationale**: Leverages FastAPI's built-in exception handling, maintains consistency
- **Alternatives Considered**: Custom exception handlers, different response formats
- **Impact**: Standardized error responses that frontend can handle consistently

## Phase 1: Data Model & API Design

### Data Model (data-model.md)

#### Entity: User
- **Attributes**:
  - `id: str` (primary key, matches Better Auth user ID format)
  - `email: str` (optional, for compatibility with Better Auth)
  - `name: str` (optional, for compatibility with Better Auth)
  - `created_at: datetime` (auto-generated)
  - `updated_at: datetime` (auto-generated, updated on changes)

- **Constraints**:
  - `id` must be unique and match the format from Better Auth JWT
  - All fields required for proper integration with Better Auth system

#### Entity: Task
- **Attributes**:
  - `id: int` (auto-incrementing primary key)
  - `user_id: str` (foreign key referencing User.id)
  - `title: str` (required, max 255 characters)
  - `description: str | None` (optional, max 1000 characters)
  - `completed: bool` (default False)
  - `created_at: datetime` (auto-generated)
  - `updated_at: datetime` (auto-generated, updated on changes)

- **Relationships**:
  - `user_id` references `User.id` (many-to-one relationship)
  - All queries must be filtered by `user_id` for security

- **Indexes**:
  - Primary index on `id`
  - Index on `user_id` for efficient filtering
  - Index on `completed` for efficient status queries
  - Composite index on `(user_id, completed)` for optimized combined queries

### API Contracts

#### GET /api/{user_id}/tasks
- **Method**: GET
- **Auth**: JWT Bearer token required
- **Params**: `user_id: str` (path), `status: str` (query, optional, values: all/pending/completed)
- **Response**: `List[TaskResponse]`
- **Codes**: 200, 401, 403, 422

#### POST /api/{user_id}/tasks
- **Method**: POST
- **Auth**: JWT Bearer token required
- **Params**: `user_id: str` (path)
- **Body**: `CreateTaskRequest`
- **Response**: `TaskResponse`
- **Codes**: 201, 401, 403, 422

#### GET /api/{user_id}/tasks/{id}
- **Method**: GET
- **Auth**: JWT Bearer token required
- **Params**: `user_id: str` (path), `id: int` (path)
- **Response**: `TaskResponse`
- **Codes**: 200, 401, 403, 404, 422

#### PUT /api/{user_id}/tasks/{id}
- **Method**: PUT
- **Auth**: JWT Bearer token required
- **Params**: `user_id: str` (path), `id: int` (path)
- **Body**: `UpdateTaskRequest`
- **Response**: `TaskResponse`
- **Codes**: 200, 401, 403, 404, 422

#### DELETE /api/{user_id}/tasks/{id}
- **Method**: DELETE
- **Auth**: JWT Bearer token required
- **Params**: `user_id: str` (path), `id: int` (path)
- **Response**: None (204 No Content)
- **Codes**: 204, 401, 403, 404, 422

#### PATCH /api/{user_id}/tasks/{id}/complete
- **Method**: PATCH
- **Auth**: JWT Bearer token required
- **Params**: `user_id: str` (path), `id: int` (path)
- **Body**: `ToggleCompleteRequest`
- **Response**: `TaskResponse`
- **Codes**: 200, 401, 403, 404, 422

### Request/Response Models

#### Request Models:
- `CreateTaskRequest`: `{ title: string, description?: string }`
- `UpdateTaskRequest`: `{ title: string, description?: string, completed: boolean }`
- `ToggleCompleteRequest`: `{ completed: boolean }`

#### Response Models:
- `TaskResponse`: `{ id: number, user_id: string, title: string, description: string | null, completed: boolean, created_at: datetime, updated_at: datetime }`

## Phase 2: Implementation Architecture

### File Structure
```
backend/
├── main.py                 # FastAPI app instance
├── .env                    # Environment variables
├── .env.example            # Template for .env
├── requirements.txt        # Python dependencies
├── models/
│   ├── __init__.py
│   ├── user.py            # User model
│   └── task.py            # Task model
├── schemas/
│   ├── __init__.py
│   ├── user.py            # Pydantic schemas for User
│   └── task.py            # Pydantic schemas for Task
├── database/
│   ├── __init__.py
│   ├── database.py        # Database engine and session setup
│   └── init_db.py         # Database initialization
├── dependencies/
│   ├── __init__.py
│   ├── auth.py            # JWT authentication dependencies
│   └── database.py        # Database session dependencies
├── routes/
│   ├── __init__.py
│   └── tasks.py           # Task-related routes
├── utils/
│   ├── __init__.py
│   ├── security.py        # Security utilities
│   └── validators.py      # Input validation utilities
├── config/
│   ├── __init__.py
│   └── settings.py        # Application settings
└── README.md             # Setup and usage instructions
```

### Component Interactions
1. **main.py** imports and mounts all routers, sets up middleware and dependencies
2. **models/** define SQLModel models with relationships and constraints
3. **schemas/** define Pydantic models for request/response validation
4. **database/** handles connection setup, session management, and initialization
5. **dependencies/** provides reusable FastAPI dependencies (auth, db session)
6. **routes/** implement the API endpoints using models, schemas, and dependencies
7. **utils/** contain helper functions for security, validation, and common operations
8. **config/** manages application settings and environment variables

### Critical Path Dependencies
- Database connection must be established before routes can be accessed
- JWT validation must occur before accessing user-specific data
- User identification must match the path parameter for all operations
- All database queries must be filtered by authenticated user_id

## Phase 3: Development Plan

### Sprint 1: Foundation Setup
- [ ] Create project structure in `backend/` directory
- [ ] Set up virtual environment and install dependencies
- [ ] Configure environment variable loading
- [ ] Implement basic FastAPI app with health check endpoint
- [ ] Set up database engine and async session dependency

### Sprint 2: Data Layer
- [ ] Define User and Task SQLModel models with relationships
- [ ] Create Pydantic schemas for requests and responses
- [ ] Implement database initialization with table creation
- [ ] Add proper indexing as specified in data model

### Sprint 3: Authentication
- [ ] Implement JWT utility functions for token verification
- [ ] Create authentication dependency for extracting and validating tokens
- [ ] Add user ID validation against path parameters
- [ ] Test authentication flow with mock tokens

### Sprint 4: Core API Implementation
- [ ] Create tasks router with all 6 endpoints
- [ ] Implement CRUD operations with proper user isolation
- [ ] Add input validation and error handling
- [ ] Ensure all queries filter by authenticated user_id

### Sprint 5: Security Hardening & Testing
- [ ] Conduct security audit for data isolation
- [ ] Test edge cases (invalid tokens, wrong user IDs, non-existent resources)
- [ ] Add comprehensive error handling
- [ ] Implement rate limiting and additional security measures

### Sprint 6: Integration & Documentation
- [ ] Test API integration with frontend mock calls
- [ ] Update README with setup instructions
- [ ] Create API documentation
- [ ] Final security and performance validation

## Phase 4: Quality Assurance

### Security Validation Checklist
- [ ] All endpoints require valid JWT token
- [ ] User ID in token matches path parameter (403 if mismatch)
- [ ] All database queries filtered by authenticated user_id
- [ ] No cross-user data access possible
- [ ] Proper error responses without information disclosure
- [ ] Input validation prevents injection attacks

### Performance Validation Checklist
- [ ] All endpoints respond within 500ms under normal load
- [ ] Proper database indexing implemented
- [ ] Efficient query patterns (no N+1 issues)
- [ ] Resource cleanup happens properly
- [ ] Concurrent request handling works correctly

### Integration Validation Checklist
- [ ] All API endpoints match frontend contract
- [ ] Request/response schemas match specification
- [ ] Error codes match specification
- [ ] Authentication flow integrates with Better Auth
- [ ] Data persistence works across application restarts

## Implementation Log

### Completed Tasks
- [ ] Architecture decisions documented
- [ ] Data models designed
- [ ] API contracts defined
- [ ] File structure planned
- [ ] Development sprints organized
- [ ] QA checklists created

### Upcoming Milestones
- [ ] Sprint 1: Foundation Setup
- [ ] Sprint 2: Data Layer
- [ ] Sprint 3: Authentication
- [ ] Sprint 4: Core API Implementation
- [ ] Sprint 5: Security Hardening & Testing
- [ ] Sprint 6: Integration & Documentation
- [ ] Final Delivery: Complete Backend Implementation