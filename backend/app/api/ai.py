from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.services.summary_service import generate_ai_summary

router = APIRouter(
    prefix="/ai",
    tags=["AI"]
)


class SummaryRequest(BaseModel):
    doctor_name: str
    specialty: str
    interaction_text: str
    sentiment: str = "Positive"


@router.post("/summary")
def generate_summary(
    request: SummaryRequest,
    db: Session = Depends(get_db)
):
    result = generate_ai_summary(
        db=db,
        doctor_name=request.doctor_name,
        specialty=request.specialty,
        interaction_text=request.interaction_text,
        sentiment=request.sentiment
    )

    return result