from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.api.deps import get_current_user, require_roles
from app.api.schemas import MentorshipRequestIn, MentorshipRequestOut
from app.db import models
from app.db.session import get_db
from app.services.audit import log_action

router = APIRouter(prefix="/mentorship", tags=["mentorship"])


@router.post("/request", response_model=MentorshipRequestOut)
def request_mentorship(
    payload: MentorshipRequestIn,
    db: Session = Depends(get_db),
    student: models.User = Depends(require_roles(models.UserRole.student)),
):
    if not student.profile or not student.profile.profile_completed:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Complete your profile before requesting")

    alumni = db.get(models.User, payload.alumni_user_id)
    if not alumni or alumni.role != models.UserRole.alumni:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Alumni not found")
    if not alumni.is_approved:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Alumni not approved yet")

    req = models.MentorshipRequest(
        student_user_id=student.id,
        alumni_user_id=alumni.id,
        message=payload.message,
    )
    db.add(req)
    log_action(
        db,
        actor_user_id=student.id,
        action="mentorship.request",
        target=req.alumni_user_id,
    )
    db.commit()
    db.refresh(req)
    return MentorshipRequestOut(
        id=req.id,
        student_user_id=req.student_user_id,
        alumni_user_id=req.alumni_user_id,
        status=req.status.value,
    )







