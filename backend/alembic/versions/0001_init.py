"""init

Revision ID: 0001_init
Revises: 
Create Date: 2026-01-28

"""

from alembic import op
import sqlalchemy as sa


revision = "0001_init"
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "users",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("email", sa.String(length=320), nullable=False),
        sa.Column("password_hash", sa.String(length=255), nullable=False),
        sa.Column("role", sa.Enum("student", "alumni", "faculty", "admin", name="userrole"), nullable=False),
        sa.Column("is_active", sa.Boolean(), nullable=False, server_default=sa.text("true")),
        sa.Column("is_approved", sa.Boolean(), nullable=False, server_default=sa.text("false")),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index("ix_users_email", "users", ["email"], unique=True)
    op.create_index("ix_users_role", "users", ["role"], unique=False)

    op.create_table(
        "profiles",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("user_id", sa.String(length=36), nullable=False),
        sa.Column("full_name", sa.String(length=200)),
        sa.Column("headline", sa.String(length=200)),
        sa.Column("bio", sa.Text()),
        sa.Column("skills_text", sa.Text()),
        sa.Column("interests_text", sa.Text()),
        sa.Column("career_goals_text", sa.Text()),
        sa.Column("industry", sa.String(length=120)),
        sa.Column("profile_completed", sa.Boolean(), nullable=False, server_default=sa.text("false")),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
        sa.ForeignKeyConstraint(["user_id"], ["users.id"], ondelete="CASCADE"),
        sa.UniqueConstraint("user_id"),
    )

    op.create_table(
        "mentorship_requests",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("student_user_id", sa.String(length=36), nullable=False),
        sa.Column("alumni_user_id", sa.String(length=36), nullable=False),
        sa.Column("message", sa.Text()),
        sa.Column("status", sa.Enum("pending", "accepted", "rejected", name="mentorshipstatus"), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.ForeignKeyConstraint(["student_user_id"], ["users.id"], ondelete="CASCADE"),
        sa.ForeignKeyConstraint(["alumni_user_id"], ["users.id"], ondelete="CASCADE"),
    )
    op.create_index("ix_mentorship_requests_student_user_id", "mentorship_requests", ["student_user_id"])
    op.create_index("ix_mentorship_requests_alumni_user_id", "mentorship_requests", ["alumni_user_id"])

    op.create_table(
        "feedback",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("user_id", sa.String(length=36), nullable=False),
        sa.Column("content", sa.Text(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.ForeignKeyConstraint(["user_id"], ["users.id"], ondelete="CASCADE"),
    )
    op.create_index("ix_feedback_user_id", "feedback", ["user_id"])

    op.create_table(
        "audit_logs",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("actor_user_id", sa.String(length=36)),
        sa.Column("action", sa.String(length=200), nullable=False),
        sa.Column("target", sa.String(length=200)),
        sa.Column("detail", sa.Text()),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index("ix_audit_logs_actor_user_id", "audit_logs", ["actor_user_id"])
    op.create_index("ix_audit_logs_action", "audit_logs", ["action"])


def downgrade() -> None:
    op.drop_index("ix_audit_logs_action", table_name="audit_logs")
    op.drop_index("ix_audit_logs_actor_user_id", table_name="audit_logs")
    op.drop_table("audit_logs")

    op.drop_index("ix_feedback_user_id", table_name="feedback")
    op.drop_table("feedback")

    op.drop_index("ix_mentorship_requests_alumni_user_id", table_name="mentorship_requests")
    op.drop_index("ix_mentorship_requests_student_user_id", table_name="mentorship_requests")
    op.drop_table("mentorship_requests")

    op.drop_table("profiles")

    op.drop_index("ix_users_role", table_name="users")
    op.drop_index("ix_users_email", table_name="users")
    op.drop_table("users")

    op.execute("DROP TYPE IF EXISTS mentorshipstatus")
    op.execute("DROP TYPE IF EXISTS userrole")







