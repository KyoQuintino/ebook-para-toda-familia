import asyncio
from contextlib import asynccontextmanager, suppress
from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List
import uuid
from datetime import datetime


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
from lib.db import client, db, ensure_indexes
from lib.catalog_seed import seed_catalog

from routers import admin, assistant, auth, contact, ebooks, site_settings, testimonials, users

logger = logging.getLogger(__name__)


async def _run_startup_job(name, job):
    """Run optional database setup without making the whole API unavailable."""
    try:
        await job()
        logger.info("%s completed", name)
    except Exception:
        logger.exception("%s failed; API remains available and the job can be retried", name)


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Database access must not block ASGI startup: Atlas connectivity can be
    # temporarily unavailable, and a failed seed must not take every route down.
    app.state.index_task = asyncio.create_task(
        _run_startup_job("ensure_indexes", ensure_indexes)
    )
    app.state.seed_task = asyncio.create_task(
        _run_startup_job("seed_catalog", seed_catalog)
    )
    yield
    for task_name in ("index_task", "seed_task"):
        task = getattr(app.state, task_name, None)
        if task and not task.done():
            task.cancel()
            with suppress(asyncio.CancelledError):
                await task
    client.close()


# Create the main app without a prefix
app = FastAPI(lifespan=lifespan)

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)


class StatusCheckCreate(BaseModel):
    client_name: str


@api_router.get("/")
async def root():
    return {"message": "Hello World"}


@api_router.get("/health")
async def health():
    return {"status": "ok", "service": "ebook-para-toda-familia-api"}


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    await db.status_checks.insert_one(status_obj.model_dump())
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**status_check) for status_check in status_checks]


api_router.include_router(auth.router)
api_router.include_router(ebooks.router)
api_router.include_router(site_settings.router)
api_router.include_router(contact.router)
api_router.include_router(testimonials.router)
api_router.include_router(assistant.router)
api_router.include_router(users.router)
api_router.include_router(admin.router)

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '').split(',') if os.environ.get('CORS_ORIGINS') else [],
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
