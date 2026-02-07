from pydantic_settings import BaseSettings
from typing import Optional
from pydantic import Field
import os


class Settings(BaseSettings):
    # Database settings
    database_url: str = Field(..., alias='DATABASE_URL')

    # Auth settings
    better_auth_secret: str = Field(..., alias='BETTER_AUTH_SECRET')
    better_auth_url: str = Field(..., alias='BETTER_AUTH_URL')

    # App settings
    app_env: str = Field(default="development", alias='APP_ENV')
    log_level: str = Field(default="info", alias='LOG_LEVEL')

    class Config:
        env_file = ".env"
        case_sensitive = False
        extra = "ignore"


settings = Settings()