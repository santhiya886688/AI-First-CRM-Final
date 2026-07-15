from sqlalchemy.orm import Session

from app.models.interaction import Interaction


def get_interaction_history(db: Session, hcp_id: int):
    interactions = (
        db.query(Interaction)
        .filter(Interaction.hcp_id == hcp_id)
        .order_by(Interaction.interaction_date.desc())
        .all()
    )

    if not interactions:
        return []

    history = []

    for interaction in interactions:
        history.append(
            {
                "interaction_id": interaction.interaction_id,
                "interaction_type": interaction.interaction_type,
                "interaction_date": str(interaction.interaction_date),
                "interaction_time": str(interaction.interaction_time),
                "topics_discussed": interaction.topics_discussed,
                "ai_summary": interaction.ai_summary,
                "sentiment": interaction.sentiment,
                "outcomes": interaction.outcomes
            }
        )

    return history