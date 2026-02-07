from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import Optional
import os

class Settings(BaseSettings):
    # Environment
    environment: str = "development"
    log_level: str = "INFO"

    # Database
    database_url: str = os.getenv("NEON_DB_URL", "")

    # Authentication
    better_auth_secret: str = os.getenv("BETTER_AUTH_SECRET", "")

    # JWT
    jwt_algorithm: str = "HS256"
    jwt_expires_delta: int = 86400  # 24 hours in seconds

    # CORS
    allowed_origins: str = os.getenv("ALLOWED_ORIGINS", "")  # Kept as ORIGINS to match .env file

    model_config = SettingsConfigDict(
        env_file=None,  # Disable automatic .env loading to avoid conflicts
        case_sensitive=False
    )

settings = Settings()