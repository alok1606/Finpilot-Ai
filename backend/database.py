from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from config import get_settings
from models.models import Base

settings = get_settings()
print("DATABASE_URL =", settings.DATABASE_URL)
engine = create_engine(settings.DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def init_db():
    Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
