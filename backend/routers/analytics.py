from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from models.models import Transaction, User
from auth import get_current_user
from collections import defaultdict
from ml.recommender import calculate_health_score
import pandas as pd

router = APIRouter(tags=["analytics"])

@router.get("/analytics")
def get_analytics(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    txns = db.query(Transaction).filter(Transaction.user_id == current_user.id).all()
    
    if not txns:
        return {
            "total_spent": 0, "transaction_count": 0,
            "category_distribution": [], "monthly_trend": [],
            "top_category": None, "avg_transaction": 0,
            "health_score": {"score": 50, "grade": "C", "message": "Upload transactions to get started."},
            "insights": []
        }

    df = pd.DataFrame([{"date": t.date, "amount": t.amount, "category": t.category} for t in txns])
    df["date"] = pd.to_datetime(df["date"])
    df["month"] = df["date"].dt.to_period("M").astype(str)

    total_spent = df["amount"].sum()
    avg_txn = df["amount"].mean()

    cat_dist = df.groupby("category")["amount"].sum().reset_index()
    cat_dist["percentage"] = (cat_dist["amount"] / total_spent * 100).round(2)
    category_distribution = cat_dist.rename(columns={"amount": "total"}).to_dict("records")

    monthly = df.groupby("month")["amount"].sum().reset_index()
    monthly = monthly.sort_values("month")
    monthly_trend = monthly.rename(columns={"amount": "total"}).to_dict("records")

    top_cat = cat_dist.loc[cat_dist["amount"].idxmax(), "category"] if not cat_dist.empty else None

    health = calculate_health_score(txns)

    insights = []
    if len(monthly_trend) >= 2:
        last = monthly_trend[-1]["total"]
        prev = monthly_trend[-2]["total"]
        change = ((last - prev) / prev * 100) if prev > 0 else 0
        if change > 10:
            insights.append(f"Spending increased {change:.1f}% vs last month.")
        elif change < -10:
            insights.append(f"Great! Spending decreased {abs(change):.1f}% vs last month.")

    if category_distribution:
        top = max(category_distribution, key=lambda x: x["total"])
        insights.append(f"Highest spend: {top['category']} at {top['percentage']:.1f}% of budget.")

    return {
        "total_spent": round(total_spent, 2),
        "transaction_count": len(txns),
        "category_distribution": category_distribution,
        "monthly_trend": monthly_trend,
        "top_category": top_cat,
        "avg_transaction": round(avg_txn, 2),
        "health_score": health,
        "insights": insights
    }
