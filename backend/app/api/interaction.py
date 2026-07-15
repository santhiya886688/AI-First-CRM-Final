from typing import List

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.interaction import Interaction
from app.models.material import Material
from app.models.sample import Sample
from app.models.follow_up import FollowUp

from app.schemas.interaction import (
    InteractionCreate,
    InteractionResponse,
)

router = APIRouter(
    prefix="/interaction",
    tags=["Interaction"]
)


@router.post("/", response_model=InteractionResponse)
def create_interaction(
    interaction: InteractionCreate,
    db: Session = Depends(get_db)
):
    db_interaction = Interaction(
        hcp_id=interaction.hcp_id,
        interaction_type=interaction.interaction_type,
        interaction_date=interaction.interaction_date,
        interaction_time=interaction.interaction_time,
        attendees=interaction.attendees,
        topics_discussed=interaction.topics_discussed,
        ai_summary=interaction.ai_summary,
        sentiment=interaction.sentiment,
        outcomes=interaction.outcomes,
    )

    db.add(db_interaction)
    db.commit()
    db.refresh(db_interaction)

    for material in interaction.materials:
        db.add(
            Material(
                interaction_id=db_interaction.interaction_id,
                material_name=material.material_name,
                quantity=material.quantity
            )
        )

    for sample in interaction.samples:
        db.add(
            Sample(
                interaction_id=db_interaction.interaction_id,
                sample_name=sample.sample_name,
                quantity=sample.quantity
            )
        )

    for followup in interaction.followups:
        db.add(
            FollowUp(
                interaction_id=db_interaction.interaction_id,
                followup_action=followup.followup_action,
                ai_suggested_followup=followup.ai_suggested_followup,
                followup_date=followup.followup_date,
                status=followup.status
            )
        )

    db.commit()
    db.refresh(db_interaction)

    return db_interaction


@router.get("/", response_model=List[InteractionResponse])
def get_all_interactions(db: Session = Depends(get_db)):
    return db.query(Interaction).all()


@router.get("/{interaction_id}", response_model=InteractionResponse)
def get_interaction(
    interaction_id: int,
    db: Session = Depends(get_db)
):
    interaction = (
        db.query(Interaction)
        .filter(Interaction.interaction_id == interaction_id)
        .first()
    )

    if not interaction:
        raise HTTPException(
            status_code=404,
            detail="Interaction not found"
        )

    return interaction


# ===========================
# UPDATE INTERACTION
# ===========================
@router.put("/{interaction_id}", response_model=InteractionResponse)
def update_interaction(
    interaction_id: int,
    updated_data: InteractionCreate,
    db: Session = Depends(get_db)
):
    interaction = (
        db.query(Interaction)
        .filter(Interaction.interaction_id == interaction_id)
        .first()
    )

    if not interaction:
        raise HTTPException(
            status_code=404,
            detail="Interaction not found"
        )

    interaction.hcp_id = updated_data.hcp_id
    interaction.interaction_type = updated_data.interaction_type
    interaction.interaction_date = updated_data.interaction_date
    interaction.interaction_time = updated_data.interaction_time
    interaction.attendees = updated_data.attendees
    interaction.topics_discussed = updated_data.topics_discussed
    interaction.ai_summary = updated_data.ai_summary
    interaction.sentiment = updated_data.sentiment
    interaction.outcomes = updated_data.outcomes

    db.commit()
    db.refresh(interaction)

    return interaction
@router.delete("/{interaction_id}")
def delete_interaction(
    interaction_id: int,
    db: Session = Depends(get_db)
):
    interaction = (
        db.query(Interaction)
        .filter(Interaction.interaction_id == interaction_id)
        .first()
    )

    if not interaction:
        raise HTTPException(
            status_code=404,
            detail="Interaction not found"
        )

    db.delete(interaction)
    db.commit()

    return {
        "message": "Interaction deleted successfully"
    }    