"""Single administrator login with an HTTP-only signed session cookie."""
import os
from datetime import datetime, timedelta, timezone
import jwt
from passlib.context import CryptContext
from fastapi import APIRouter, HTTPException, Request, Response
from pydantic import BaseModel, EmailStr, SecretStr

router = APIRouter(prefix="/auth", tags=["authentication"])
passwords = CryptContext(schemes=["bcrypt"], deprecated="auto")

class LoginBody(BaseModel):
    email: EmailStr
    password: SecretStr

def decode_session(token: str) -> dict:
    secret = os.environ.get("AUTH_SECRET", "")
    if len(secret) < 32:
        raise HTTPException(status_code=503, detail="Authentication is not configured")
    try:
        return jwt.decode(token, secret, algorithms=["HS256"], options={"require": ["exp", "iat", "sub"]})
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid or expired session")

@router.post("/login")
async def login(body: LoginBody, response: Response):
    email = os.environ.get("ADMIN_EMAIL", "").strip().lower()
    password_hash = os.environ.get("ADMIN_PASSWORD_HASH", "")
    secret = os.environ.get("AUTH_SECRET", "")
    if not email or not password_hash or len(secret) < 32:
        raise HTTPException(status_code=503, detail="Admin authentication is not configured")
    try:
        valid_password = passwords.verify(body.password.get_secret_value(), password_hash)
    except (ValueError, TypeError):
        valid_password = False
    if body.email.lower() != email or not valid_password:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    now = datetime.now(timezone.utc)
    token = jwt.encode({"sub": email, "iat": now, "exp": now + timedelta(hours=8)}, secret, algorithm="HS256")
    response.set_cookie("admin_session", token, httponly=True, secure=True, samesite="lax", max_age=28800, path="/")
    return {"authenticated": True, "email": email}

@router.get("/session")
async def session(request: Request):
    token = request.cookies.get("admin_session")
    if not token:
        raise HTTPException(status_code=401, detail="Not signed in")
    claims = decode_session(token)
    return {"email": claims["sub"], "role": "admin"}

@router.post("/logout")
async def logout(response: Response):
    response.delete_cookie("admin_session", path="/", secure=True, httponly=True, samesite="lax")
    return {"authenticated": False}
