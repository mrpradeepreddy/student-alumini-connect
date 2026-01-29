from __future__ import annotations

from fastapi import APIRouter

from app.api.routers import admin, ai, auth, mentorship, users

api_router = APIRouter()
api_router.include_router(auth.router)
api_router.include_router(users.router)
api_router.include_router(mentorship.router)
api_router.include_router(ai.router)
api_router.include_router(admin.router)







