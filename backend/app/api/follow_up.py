from typing import List

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.follow_up import FollowUp
from app.schemas.follow_up import FollowUpResponse

router = APIRouter(
    prefix="/followup",
    tags=["Follow Up"]
)


@router.get("/", response_model=List[FollowUpResponse])
def get_all_followups(db: Session = Depends(get_db)):
    return db.query(FollowUp).all()


@router.put("/{followup_id}/complete")
def complete_followup(
    followup_id: int,
    db: Session = Depends(get_db)
):
    followup = (
        db.query(FollowUp)
        .filter(FollowUp.followup_id == followup_id)
        .first()
    )

    if not followup:
        raise HTTPException(
            status_code=404,
            detail="Follow-up not found"
        )

    followup.status = "Completed"

    db.commit()

    return {
        "message": "Follow-up completed successfully"
    }