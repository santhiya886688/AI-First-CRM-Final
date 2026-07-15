from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database.connection import get_db

from app.models.hcp import HCP
from app.models.interaction import Interaction
from app.models.follow_up import FollowUp

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get("/stats")
def dashboard_stats(db: Session = Depends(get_db)):

    total_hcp = db.query(HCP).count()

    total_interactions = db.query(Interaction).count()

    pending_followups = (
        db.query(FollowUp)
        .filter(FollowUp.status == "Pending")
        .count()
    )

    ai_summaries = (
        db.query(Interaction)
        .filter(Interaction.ai_summary != None)
        .count()
    )

    recent = (
        db.query(Interaction)
        .order_by(Interaction.interaction_date.desc())
        .limit(5)
        .all()
    )

    recent_data = []

    for item in recent:

        recent_data.append({

            "doctor": item.hcp.hcp_name,

            "type": item.interaction_type,

            "date": item.interaction_date,

            "status": "Completed"

        })

    return {

        "total_hcp": total_hcp,

        "total_interactions": total_interactions,

        "pending_followups": pending_followups,

        "ai_summaries": ai_summaries,

        "recent_interactions": recent_data

    }