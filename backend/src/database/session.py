from sqlmodel import create_engine
from src.config.settings import settings
import os

# Create the database engine
# Check if database_url is set, if not, use a default SQLite for testing
if not settings.database_url:
    # Fallback to SQLite for local development/testing
    DATABASE_PATH = os.path.join(os.path.dirname(__file__), "..", "..", "todo_dev.db")
    engine = create_engine(f"sqlite:///{os.path.abspath(DATABASE_PATH)}", echo=True)
else:
    engine = create_engine(settings.database_url, echo=True)