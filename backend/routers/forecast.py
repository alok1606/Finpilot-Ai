from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from models.models import Transaction, User
from auth import get_current_user
from ml.forecaster import train_and_forecast

router = APIRouter(tags=["forecast"])

@router.get("/forecast")
def get_forecast(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    txns = db.query(Transaction).filter(Transaction.user_id == current_user.id).order_by(Transaction.date).all()
    forecasts, metrics = train_and_forecast(txns, months_ahead=3)
    return {"forecasts": forecasts, "metrics": metrics}
