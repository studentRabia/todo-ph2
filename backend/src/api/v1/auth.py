from fastapi import APIRouter, Depends, HTTPException, status
from typing import Dict, Any
from datetime import timedelta
from src.auth.jwt_handler import create_access_token
from src.config.settings import settings

router = APIRouter()

# Mock user database (in a real app, this would be a proper database)
mock_users_db = {
    "test@example.com": {
        "id": "user-1",
        "email": "test@example.com",
        "name": "Test User",
        "hashed_password": "fake-hashed-password",  # In a real app, this would be properly hashed
    },
    "john@example.com": {
        "id": "user-2",
        "email": "john@example.com",
        "name": "John Doe",
        "hashed_password": "fake-hashed-password",
    },
    "admin@example.com": {
        "id": "user-3",
        "email": "admin@example.com",
        "name": "Admin User",
        "hashed_password": "fake-hashed-password",
    }
}

class AuthRequest:
    def __init__(self, email: str, password: str):
        self.email = email
        self.password = password

@router.post("/auth/login")
def login_user(request_data: Dict[str, str]):
    """Login endpoint that returns a JWT token"""
    email = request_data.get("email")
    password = request_data.get("password")

    # Validate input
    if not email or not password:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email and password are required"
        )

    # Check if user exists (mock implementation)
    user = mock_users_db.get(email)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )

    # In a real app, we would verify the password hash here
    # For this mock, we'll assume the password is always correct
    # (this is just for testing the task functionality)
    # In this mock, we'll accept any password for simplicity

    # Create JWT token
    access_token_expires = timedelta(seconds=settings.jwt_expires_delta)
    token_data = {
        "userId": user["id"],
        "email": user["email"]
    }
    access_token = create_access_token(
        data=token_data,
        expires_delta=access_token_expires
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": user["id"],
            "email": user["email"],
            "name": user["name"]
        }
    }

@router.post("/auth/register")
def register_user(request_data: Dict[str, str]):
    """Register endpoint that creates a new user and returns a JWT token"""
    email = request_data.get("email")
    password = request_data.get("password")
    name = request_data.get("name")

    # Validate input
    if not email or not password or not name:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email, password, and name are required"
        )

    # Check if user already exists
    if email in mock_users_db:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User with this email already exists"
        )

    # Create new user (mock implementation)
    new_user_id = f"user-{len(mock_users_db) + 1}"
    new_user = {
        "id": new_user_id,
        "email": email,
        "name": name,
        "hashed_password": "fake-hashed-password"  # In a real app, properly hash the password
    }

    mock_users_db[email] = new_user

    # Create JWT token
    access_token_expires = timedelta(seconds=settings.jwt_expires_delta)
    token_data = {
        "userId": new_user["id"],
        "email": new_user["email"]
    }
    access_token = create_access_token(
        data=token_data,
        expires_delta=access_token_expires
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": new_user["id"],
            "email": new_user["email"],
            "name": new_user["name"]
        }
    }