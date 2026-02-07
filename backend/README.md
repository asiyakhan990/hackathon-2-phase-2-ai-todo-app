# Backend API for Todo Application

This is the FastAPI backend for the secure todo application with JWT authentication and user isolation.

## Setup

1. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

2. Copy the environment file and fill in your values:
   ```bash
   cp .env.example .env
   ```

3. Install uvicorn if not already installed:
   ```bash
   pip install "uvicorn[standard]"
   ```

## Running the Application

Run the application in development mode:
```bash
cd backend
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`.

API documentation will be available at:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Environment Variables

- `BETTER_AUTH_SECRET`: Secret key for JWT token validation
- `BETTER_AUTH_URL`: URL of the Better Auth service
- `DATABASE_URL`: PostgreSQL database connection string
- `APP_ENV`: Application environment (development/production)
- `LOG_LEVEL`: Logging level (debug/info/warning/error)

## API Endpoints

The API provides the following endpoints:

- `GET /health` - Health check endpoint
- `GET /api/{user_id}/tasks` - Get user's tasks
- `POST /api/{user_id}/tasks` - Create a new task
- `GET /api/{user_id}/tasks/{id}` - Get a specific task
- `PUT /api/{user_id}/tasks/{id}` - Update a task
- `DELETE /api/{user_id}/tasks/{id}` - Delete a task
- `PATCH /api/{user_id}/tasks/{id}/complete` - Toggle task completion status

All endpoints except `/health` require a valid JWT token in the Authorization header.