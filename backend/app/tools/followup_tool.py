from datetime import date, timedelta

from sqlalchemy.orm import Session

from app.models.follow_up import FollowUp


def get_followup_history(db: Session, interaction_id: int):
    followups = (
        db.query(FollowUp)
        .filter(FollowUp.interaction_id == interaction_id)
        .all()
    )

    if not followups:
        return []

    result = []

    for followup in followups:
        result.append(
            {
                "followup_id": followup.followup_id,
                "followup_action": followup.followup_action,
                "ai_suggested_followup": followup.ai_suggested_followup,
                "followup_date": str(followup.followup_date),
                "status": followup.status
            }
        )

    return result


def recommend_followup(sentiment: str):
    sentiment = sentiment.lower()

    if sentiment == "positive":
        return {
            "recommended_action": "Schedule follow-up meeting",
            "recommended_date": str(date.today() + timedelta(days=14)),
            "priority": "High"
        }

    elif sentiment == "neutral":
        return {
            "recommended_action": "Share product brochure",
            "recommended_date": str(date.today() + timedelta(days=21)),
            "priority": "Medium"
        }

    return {
        "recommended_action": "Reconnect with doctor",
        "recommended_date": str(date.today() + timedelta(days=30)),
        "priority": "Normal"
    }