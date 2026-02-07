from datetime import datetime, timedelta
from typing import Optional
from jose import JWTError, jwt
from config.settings import settings
from fastapi import HTTPException, status


def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    """Create JWT access token"""
    to_encode = data.copy()

    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)

    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, settings.better_auth_secret, algorithm="HS256")
    return encoded_jwt


def verify_token(token: str) -> Optional[dict]:
    """Verify JWT token and return payload if valid"""
    try:
        payload = jwt.decode(token, settings.better_auth_secret, algorithms=["HS256"])
        return payload
    except JWTError:
        return None
    except Exception:
        return None


def is_token_expired(payload: dict) -> bool:
    """Check if token is expired"""
    try:
        exp = payload.get("exp")
        if exp is None:
            return True

        return datetime.fromtimestamp(exp) < datetime.utcnow()
    except Exception:
        return True