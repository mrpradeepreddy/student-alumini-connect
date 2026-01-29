from __future__ import annotations

from sqlalchemy.orm import Session

from app.db import models


def log_action(
    db: Session,
    *,
    actor_user_id: str | None,
    action: str,
    target: str | None = None,
    detail: str | None = None,
) -> None:
    db.add(
        models.AuditLog(
            actor_user_id=actor_user_id,
            action=action,
            target=target,
            detail=detail,
        )
    )







