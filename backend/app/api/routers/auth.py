from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.api.schemas import LoginIn, RegisterIn, TokenOut, UserOut
from app.db import models
from app.db.session import get_db
from app.security.jwt import create_access_token
from app.security.passwords import hash_password, verify_password
from app.services.audit import log_action

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/register", response_model=UserOut)
def register(payload: RegisterIn, db: Session = Depends(get_db)):
    existing = db.scalar(select(models.User).where(models.User.email == payload.email))
    if existing:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Email already registered")

    # Auto-approve non-alumni by default. Alumni require admin approval.
    is_approved = payload.role != models.UserRole.alumni
    user = models.User(
        email=payload.email,
        password_hash=hash_password(payload.password),
        role=payload.role,
        is_approved=is_approved,
    )
    db.add(user)
    db.flush()
    db.add(models.Profile(user_id=user.id, profile_completed=False))

    log_action(db, actor_user_id=user.id, action="user.register", target=user.email, detail=f"role={user.role}")
    db.commit()

    return UserOut(
        id=user.id,
        email=user.email,
        role=user.role,
        is_active=user.is_active,
        is_approved=user.is_approved,
    )


@router.post("/login", response_model=TokenOut)
def login(payload: LoginIn, db: Session = Depends(get_db)):
    user = db.scalar(select(models.User).where(models.User.email == payload.email))
    if not user or not verify_password(payload.password, user.password_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid email or password")

    token = create_access_token(subject=user.id, role=user.role.value)
    log_action(db, actor_user_id=user.id, action="user.login", target=user.email)
    db.commit()
    return TokenOut(access_token=token)







