from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from models.models import Transaction, User
from auth import get_current_user
from ml.anomaly_detector import detect_anomalies

router = APIRouter(tags=["anomalies"])

@router.get("/anomalies")
def get_anomalies(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    txns = db.query(Transaction).filter(Transaction.user_id == current_user.id).order_by(Transaction.date.desc()).all()
    if not txns:
        return {"anomalies": [], "total_suspicious": 0, "total_normal": 0}
    results = detect_anomalies(txns)
    suspicious = [r for r in results if r["is_anomaly"]]
    normal = [r for r in results if not r["is_anomaly"]]
    return {"anomalies": results, "total_suspicious": len(suspicious), "total_normal": len(normal)}
