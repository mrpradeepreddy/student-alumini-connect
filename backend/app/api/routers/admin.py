from __future__ import annotations

import csv
import io

from fastapi import APIRouter, Depends
from fastapi.responses import Response
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.api.deps import require_roles
from app.db import models
from app.db.session import get_db

router = APIRouter(prefix="/admin", tags=["admin"])


@router.get("/reports/users.csv")
def users_report_csv(
    db: Session = Depends(get_db),
    _admin: models.User = Depends(require_roles(models.UserRole.admin)),
):
    users = db.scalars(select(models.User)).all()
    buf = io.StringIO()
    writer = csv.writer(buf)
    writer.writerow(["id", "email", "role", "is_active", "is_approved", "created_at"])
    for u in users:
        writer.writerow([u.id, u.email, u.role.value, u.is_active, u.is_approved, u.created_at.isoformat()])

    return Response(content=buf.getvalue(), media_type="text/csv")







