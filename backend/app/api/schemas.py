from __future__ import annotations

from pydantic import BaseModel, EmailStr, Field

from app.db.models import UserRole


class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"


class RegisterIn(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    role: UserRole


class LoginIn(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    id: str
    email: EmailStr
    role: UserRole
    is_active: bool
    is_approved: bool


class ProfileIn(BaseModel):
    full_name: str | None = None
    headline: str | None = None
    bio: str | None = None
    skills_text: str | None = None
    interests_text: str | None = None
    career_goals_text: str | None = None
    industry: str | None = None
    profile_completed: bool = False


class ProfileOut(ProfileIn):
    user_id: str


class MentorshipRequestIn(BaseModel):
    alumni_user_id: str
    message: str | None = None


class MentorshipRequestOut(BaseModel):
    id: str
    student_user_id: str
    alumni_user_id: str
    status: str


class MentorMatchOut(BaseModel):
    alumni_user_id: str
    relevance_score: float
    confidence: float
    reason: str | None = None







