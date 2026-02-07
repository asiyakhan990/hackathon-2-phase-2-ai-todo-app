from pydantic import BaseModel, validator, field_validator
from typing import Optional


class TaskValidator:
    @staticmethod
    def validate_title(title: str) -> str:
        if not title or len(title.strip()) == 0:
            raise ValueError("Title cannot be empty")

        if len(title) > 255:
            raise ValueError("Title must be less than 256 characters")

        return title.strip()

    @staticmethod
    def validate_description(description: Optional[str]) -> Optional[str]:
        if description is None:
            return description

        if len(description) > 1000:
            raise ValueError("Description must be less than 1001 characters")

        return description


class InputValidator:
    @staticmethod
    def sanitize_input(text: str) -> str:
        """Basic input sanitization to prevent common injection attacks"""
        # Remove potentially dangerous characters
        sanitized = text.replace("<script", "").replace("javascript:", "")
        return sanitized