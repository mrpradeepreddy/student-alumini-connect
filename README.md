# College Alumni Connect & Management System

Monorepo scaffold for:
- **Backend**: FastAPI + SQLAlchemy + Alembic + JWT auth + RBAC
- **DB**: PostgreSQL (Docker)
- **Frontend**: React (Vite)

## Quickstart (local)

### 1) Start Postgres

```bash
cd infra
docker compose up -d
```

### 2) Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy env.example .env
alembic upgrade head
uvicorn app.main:app --reload --port 8001
```

Backend runs at `http://127.0.0.1:8001` and Swagger at `http://127.0.0.1:8001/docs`.

### 3) Frontend

```bash
cd frontend
npm install
npm run dev
```

## What’s implemented (baseline)

- **Auth**: `POST /auth/register`, `POST /auth/login`
- **Profile**: `GET /users/profile`, `PUT /users/profile`
- **Mentorship**: `POST /mentorship/request`
- **AI matching (stub)**: `GET /ai/match-mentor` (deterministic similarity; Gemini integration is behind a feature flag)
- **Admin**: `GET /admin/reports/users.csv` (example report)

## Environment variables

Backend reads from `backend/.env`:
- `DATABASE_URL` (e.g. `postgresql+psycopg://postgres:postgres@localhost:5432/alumni_connect`)
- `JWT_SECRET`
- `JWT_ALG` (default `HS256`)
- `ACCESS_TOKEN_EXPIRES_MIN` (default `60`)
- `GEMINI_API_KEY` (optional for later)
- `ENABLE_GEMINI` (`0`/`1`)


