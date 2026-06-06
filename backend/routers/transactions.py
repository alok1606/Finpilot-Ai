from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session
from database import get_db
from models.models import Transaction, User
from auth import get_current_user
from ml.categorizer import predict_categories_batch, train_model
import pandas as pd
import io

router = APIRouter(tags=["transactions"])

@router.post("/upload")
async def upload_transactions(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if not file.filename.endswith(".csv"):
        raise HTTPException(status_code=400, detail="Only CSV files allowed")

    content = await file.read()
    try:
        df = pd.read_csv(
            io.StringIO(content.decode("utf-8")),
            header=None,
            names=["date", "description", "amount"],
            skipinitialspace=True,
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Invalid CSV format: {str(e)}")

    if df.empty:
        raise HTTPException(status_code=400, detail="CSV file is empty")

    df["amount"] = pd.to_numeric(df["amount"], errors="coerce")
    df = df.dropna(subset=["amount"]).copy()
    df["date"] = pd.to_datetime(df["date"], errors="coerce")
    df = df.dropna(subset=["date"]).reset_index(drop=True)

    if df.empty:
        raise HTTPException(status_code=400, detail="No valid rows found after parsing")

    descriptions = df["description"].astype(str).tolist()

    try:
        train_model()
        categories = predict_categories_batch(descriptions)
    except Exception:
        categories = ["Miscellaneous"] * len(descriptions)

    transactions = []
    for i, row in df.iterrows():
        t = Transaction(
            user_id=current_user.id,
            date=row["date"].to_pydatetime(),
            description=str(row["description"]),
            amount=float(row["amount"]),
            category=categories[i] if i < len(categories) else "Miscellaneous",
        )
        transactions.append(t)

    db.add_all(transactions)
    db.commit()
    return {"message": f"Successfully uploaded {len(transactions)} transactions", "count": len(transactions)}


@router.get("/transactions")
def get_transactions(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    txns = (
        db.query(Transaction)
        .filter(Transaction.user_id == current_user.id)
        .order_by(Transaction.date.desc())
        .all()
    )
    return [
        {
            "id": t.id,
            "date": t.date.strftime("%Y-%m-%d"),
            "description": t.description,
            "amount": t.amount,
            "category": t.category,
        }
        for t in txns
    ]


@router.delete("/transactions/{transaction_id}")
def delete_transaction(
    transaction_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    t = (
        db.query(Transaction)
        .filter(Transaction.id == transaction_id, Transaction.user_id == current_user.id)
        .first()
    )
    if not t:
        raise HTTPException(status_code=404, detail="Transaction not found")
    db.delete(t)
    db.commit()
    return {"message": "Deleted"}
