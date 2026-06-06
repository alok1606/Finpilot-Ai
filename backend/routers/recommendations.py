from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from models.models import Transaction, User
from auth import get_current_user
from ml.recommender import generate_recommendations, calculate_health_score

router = APIRouter(tags=["recommendations"])

@router.get("/recommendations")
def get_recommendations(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    txns = db.query(Transaction).filter(Transaction.user_id == current_user.id).all()
    recs = generate_recommendations(txns)
    health = calculate_health_score(txns)
    return {"recommendations": recs, "health_score": health}
