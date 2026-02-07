from fastapi import Depends, HTTPException, status, Header
from typing import Dict, Optional
from utils.security import verify_token
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials


security = HTTPBearer()


def get_current_user(
    x_user_id: str = Header(None),  # Support X-User-ID header from proxy
    credentials: HTTPAuthorizationCredentials = Depends(security)
) -> str:
    """
    Extract and verify JWT token or X-User-ID header, return user_id
    """
    # First, check if X-User-ID header is provided (from proxy)
    if x_user_id:
        return x_user_id

    # Otherwise, use traditional JWT authentication
    token = credentials.credentials
    payload = verify_token(token)

    if payload is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )

    user_id = payload.get("sub")

    if user_id is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials - no user ID",
            headers={"WWW-Authenticate": "Bearer"},
        )

    return user_id


def verify_user_match(current_user_id: str = Depends(get_current_user)) -> str:
    """
    Verify that the authenticated user matches the user_id in the path
    """
    # This function will be called with both the current user ID and the path user ID
    # to verify they match. The actual verification happens in the route handlers.
    return current_user_id