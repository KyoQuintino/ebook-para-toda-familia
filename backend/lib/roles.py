"""Authorization dependency for the single configured store administrator."""
from fastapi import Depends, HTTPException, Request
from lib.auth import decode_session

ROLES = ["admin"]
DEFAULT_ROLE = "admin"
RANK = {"admin": 1}
IN_ENV = {"env": {"$in": ["live", "preview", None]}}

def effective_role(role):
    return "admin" if role == "admin" else "member"

async def current_member(request: Request):
    token = request.cookies.get("admin_session")
    if not token:
        raise HTTPException(status_code=401, detail="Not signed in")
    claims = decode_session(token)
    return {"user_id": claims["sub"], "email": claims["sub"], "role": "admin", "env": "live"}

def require_role(*roles: str):
    async def check(member: dict = Depends(current_member)):
        if member["role"] not in roles:
            raise HTTPException(status_code=403, detail="Not allowed")
        return member
    return check
