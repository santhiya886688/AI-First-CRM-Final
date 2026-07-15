from sqlalchemy import Column, Integer, String, Text, Date, ForeignKey
from sqlalchemy.orm import relationship

from app.database.base import Base


class FollowUp(Base):
    __tablename__ = "follow_up"

    followup_id = Column(Integer, primary_key=True, index=True)

    interaction_id = Column(
        Integer,
        ForeignKey("interaction.interaction_id", ondelete="CASCADE"),
        nullable=False
    )

    followup_action = Column(Text)
    ai_suggested_followup = Column(Text)
    followup_date = Column(Date)
    status = Column(String(30))

    interaction = relationship(
        "Interaction",
        back_populates="followups"
    )