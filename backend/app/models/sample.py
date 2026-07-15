from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship

from app.database.base import Base


class Sample(Base):
    __tablename__ = "interaction_sample"

    sample_id = Column(Integer, primary_key=True, index=True)

    interaction_id = Column(
        Integer,
        ForeignKey("interaction.interaction_id", ondelete="CASCADE"),
        nullable=False
    )

    sample_name = Column(String(150))
    quantity = Column(Integer, default=0)

    interaction = relationship(
        "Interaction",
        back_populates="samples"
    )