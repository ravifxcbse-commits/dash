from datetime import datetime, timedelta
from typing import Optional
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import JWTError, jwt
from passlib.context import CryptContext
from motor.motor_asyncio import AsyncIOMotorDatabase
from bson import ObjectId
import os
from models import User, TokenData

# Configuration
SECRET_KEY = os.getenv("JWT_SECRET", "your-secret-key-change-in-production")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

async def get_user_by_email(db: AsyncIOMotorDatabase, email: str):
    user_dict = await db.users.find_one({"email": email})
    if user_dict:
        user_dict["_id"] = str(user_dict["_id"])
        return User(**user_dict)
    return None

async def authenticate_user(db: AsyncIOMotorDatabase, email: str, password: str):
    user = await get_user_by_email(db, email)
    if not user:
        return False
    # For demo purposes, we'll check against a simple password
    # In production, you should hash passwords properly
    if password == "password123":  # Simple demo password
        return user
    return False

async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
):
    # For demo purposes, we'll return a mock user without requiring authentication
    # In production, you would properly validate the JWT token
    from database import get_database
    db = await get_database()
    
    # Return the sample user for demo
    user_dict = await db.users.find_one({"email": "ravi.student@example.com"})
    if user_dict:
        user_dict["_id"] = str(user_dict["_id"])
        return User(**user_dict)
    
    # If no sample user found, create a mock user for demo
    return User(
        id="670574b8e43ac98f608730df",
        studentId="S2025CSE045",
        name="Ravi Kumar", 
        email="ravi.student@example.com",
        course="B.Tech Computer Science",
        year="3rd Year",
        semester="6th Semester",
        enrolledClasses=[],
        createdAt=datetime.utcnow(),
        updatedAt=datetime.utcnow()
    )