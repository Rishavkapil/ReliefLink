from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.database import Base, engine
from app.routers import auth, contact

# Creates tables if they don't exist yet. Fine for getting started;
# swap for Alembic migrations once the schema needs to evolve.
Base.metadata.create_all(bind=engine)

app = FastAPI(title="ReliefLink API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(contact.router)


@app.get("/api/health")
def health_check():
    return {"status": "ok"}
