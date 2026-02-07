"""add start_date and end_date to tasks

Revision ID: 001_add_dates_to_tasks
Revises:
Create Date: 2026-01-09 03:40:00.000000

"""
from typing import Sequence, Union
from alembic import op
import sqlalchemy as sa
import sqlmodel.sql.sqltypes
from datetime import datetime


# revision identifiers, used by Alembic.
revision: str = '001_add_dates_to_tasks'
down_revision: Union[str, None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # Add start_date column
    op.add_column('task', sa.Column('start_date', sa.DateTime(), nullable=True))
    # Add end_date column
    op.add_column('task', sa.Column('end_date', sa.DateTime(), nullable=True))


def downgrade() -> None:
    # Drop end_date column
    op.drop_column('task', 'end_date')
    # Drop start_date column
    op.drop_column('task', 'start_date')