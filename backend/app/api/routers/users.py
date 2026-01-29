from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.api.schemas import ProfileIn, ProfileOut, UserOut
from app.db import models
from app.db.session import get_db
from app.services.audit import log_action

router = APIRouter(prefix="/users", tags=["users"])


@router.get("/profile", response_model=ProfileOut)
def get_my_profile(
    db: Session = Depends(get_db),
    user: models.User = Depends(get_current_user),
):
    profile = user.profile
    if not profile:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Profile not found")
    return ProfileOut(
        user_id=user.id,
        full_name=profile.full_name,
        headline=profile.headline,
        bio=profile.bio,
        skills_text=profile.skills_text,
        interests_text=profile.interests_text,
        career_goals_text=profile.career_goals_text,
        industry=profile.industry,
        profile_completed=profile.profile_completed,
    )


@router.put("/profile", response_model=ProfileOut)
def update_my_profile(
    payload: ProfileIn,
    db: Session = Depends(get_db),
    user: models.User = Depends(get_current_user),
):
    profile = user.profile
    if not profile:
        profile = models.Profile(user_id=user.id)
        db.add(profile)

    for k, v in payload.model_dump().items():
        setattr(profile, k, v)

    log_action(db, actor_user_id=user.id, action="profile.update", target=user.id)
    db.commit()
    db.refresh(profile)
    return ProfileOut(
        user_id=user.id,
        full_name=profile.full_name,
        headline=profile.headline,
        bio=profile.bio,
        skills_text=profile.skills_text,
        interests_text=profile.interests_text,
        career_goals_text=profile.career_goals_text,
        industry=profile.industry,
        profile_completed=profile.profile_completed,
    )


@router.get("/me", response_model=UserOut)
def me(user: models.User = Depends(get_current_user)):
    return UserOut(
        id=user.id,
        email=user.email,
        role=user.role,
        is_active=user.is_active,
        is_approved=user.is_approved,
    )







