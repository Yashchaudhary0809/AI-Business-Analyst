from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.services.ai_service import (
    get_ai_insights,
    ask_your_data,
)

router = APIRouter(
    prefix="/ai",
    tags=["AI"]
)


@router.get("/insights")
def ai_insights(db: Session = Depends(get_db)):
    return get_ai_insights(db)


@router.post("/ask")
def ask_data(
    payload: dict,
    db: Session = Depends(get_db)
):
    question = payload.get("question", "").strip()

    if not question:
        return {
            "question": "",
            "answer": "Please enter a question."
        }

    return ask_your_data(question, db)