from __future__ import annotations

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

    database_url: str = "postgresql+psycopg://postgres:postgres@localhost:5432/alumni_connect"
    jwt_secret: str = "change_me"
    jwt_alg: str = "HS256"
    access_token_expires_min: int = 60

    enable_gemini: bool = False
    gemini_api_key: str | None = None


settings = Settings()







