from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from database import get_db
from models.models import Transaction, User
from auth import get_current_user
from config import get_settings
from collections import defaultdict
import google.generativeai as genai

router = APIRouter(tags=["ai"])

class ChatRequest(BaseModel):
    message: str

def build_financial_context(txns: list) -> str:
    if not txns:
        return "No transaction data available."
    
    total = sum(t.amount for t in txns)
    category_totals = defaultdict(float)
    for t in txns:
        category_totals[t.category] += t.amount

    months = set(str(t.date)[:7] for t in txns)
    monthly_avg = total / max(1, len(months))

    top_cats = sorted(category_totals.items(), key=lambda x: x[1], reverse=True)[:5]
    cat_summary = ", ".join([f"{k}: ₹{v:.0f}" for k, v in top_cats])

    recent = sorted(txns, key=lambda t: t.date, reverse=True)[:5]
    recent_str = "\n".join([f"- {t.description}: ₹{t.amount} ({t.category})" for t in recent])

    return f"""
User Financial Summary:
- Total Spent: ₹{total:.2f}
- Monthly Average: ₹{monthly_avg:.2f}
- Number of Transactions: {len(txns)}
- Active Months: {len(months)}
- Top Categories: {cat_summary}
- Recent Transactions:
{recent_str}
"""

@router.post("/ai/chat")
async def chat_with_advisor(
    req: ChatRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    settings = get_settings()
    if not settings.GEMINI_API_KEY:
        raise HTTPException(status_code=503, detail="AI service not configured. Please add GEMINI_API_KEY.")

    txns = db.query(Transaction).filter(Transaction.user_id == current_user.id).all()
    context = build_financial_context(txns)

    genai.configure(api_key=settings.GEMINI_API_KEY)
    model = genai.GenerativeModel("models/gemini-2.5-flash")

    system_prompt = f"""You are FinPilot AI, an expert personal finance advisor. 
You have access to the user's financial data. Provide concise, actionable advice in 2-4 sentences.
Use Indian Rupee (₹) format. Be friendly, professional, and data-driven.

{context}

User Question: {req.message}"""

    try:
        response = model.generate_content(system_prompt)
        return {"response": response.text, "context_used": True}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI error: {str(e)}")
