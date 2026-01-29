from __future__ import annotations

from sqlalchemy import create_engine
from sqlalchemy.orm import Session, sessionmaker

from app.core.settings import settings

_engine = None
_SessionLocal = None


def _get_engine():
    global _engine
    if _engine is None:
        try:
            _engine = create_engine(settings.database_url, pool_pre_ping=True)
        except ModuleNotFoundError as e:
            # Common when deps haven't been installed into the active env yet.
            raise RuntimeError(
                "Database driver not installed. Install backend requirements first: "
                "`pip install -r requirements.txt`"
            ) from e
    return _engine


def _get_sessionmaker():
    global _SessionLocal
    if _SessionLocal is None:
        _SessionLocal = sessionmaker(bind=_get_engine(), autoflush=False, autocommit=False, class_=Session)
    return _SessionLocal


def get_db():
    db = _get_sessionmaker()()
    try:
        yield db
    finally:
        db.close()


