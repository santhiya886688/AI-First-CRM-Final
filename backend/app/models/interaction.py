from sqlalchemy import Column, Integer, String, Date, Time, Text, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from app.database.base import Base


class Interaction(Base):
    __tablename__ = "interaction"

    interaction_id = Column(Integer, primary_key=True, index=True)

    hcp_id = Column(
        Integer,
        ForeignKey("hcp.hcp_id", ondelete="CASCADE"),
        nullable=False
    )

    interaction_type = Column(String(50), nullable=False)
    interaction_date = Column(Date, nullable=False)
    interaction_time = Column(Time, nullable=False)

    attendees = Column(Text)
    topics_discussed = Column(Text)
    ai_summary = Column(Text)
    sentiment = Column(String(20))
    outcomes = Column(Text)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    hcp = relationship(
        "HCP",
        back_populates="interactions"
    )

    materials = relationship(
        "Material",
        back_populates="interaction",
        cascade="all, delete"
    )

    samples = relationship(
        "Sample",
        back_populates="interaction",
        cascade="all, delete"
    )

    followups = relationship(
        "FollowUp",
        back_populates="interaction",
        cascade="all, delete"
    )