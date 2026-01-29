from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.api.deps import get_current_user, require_roles
from app.api.schemas import MentorMatchOut
from app.db import models
from app.db.session import get_db
from app.services.matching import simple_similarity

router = APIRouter(prefix="/ai", tags=["ai"])


@router.get("/match-mentor", response_model=list[MentorMatchOut])
def match_mentor(
    db: Session = Depends(get_db),
    student: models.User = Depends(require_roles(models.UserRole.student)),
):
    if not student.profile or not student.profile.profile_completed:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Complete your profile first")

    # Fetch approved alumni
    alumni_users = db.scalars(
        select(models.User)
        .where(models.User.role == models.UserRole.alumni)
        .where(models.User.is_approved == True)  # noqa: E712
    ).all()

    student_text = " ".join(
        filter(
            None,
            [
                student.profile.skills_text,
                student.profile.interests_text,
                student.profile.career_goals_text,
            ],
        )
    )

    ranked: list[MentorMatchOut] = []
    for alumni in alumni_users:
        if not alumni.profile:
            continue
        alumni_text = " ".join(
            filter(
                None,
                [
                    alumni.profile.skills_text,
                    alumni.profile.industry,
                    alumni.profile.headline,
                ],
            )
        )
        score = simple_similarity(student_text, alumni_text)
        ranked.append(
            MentorMatchOut(
                alumni_user_id=alumni.id,
                relevance_score=round(score, 4),
                confidence=round(min(1.0, score * 1.2), 4),
                reason="token overlap (baseline matcher)",
            )
        )

    ranked.sort(key=lambda m: m.relevance_score, reverse=True)
    return ranked[:10]







