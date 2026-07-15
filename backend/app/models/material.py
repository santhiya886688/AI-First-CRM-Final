from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship

from app.database.base import Base


class Material(Base):
    __tablename__ = "interaction_material"

    material_id = Column(Integer, primary_key=True, index=True)

    interaction_id = Column(
        Integer,
        ForeignKey("interaction.interaction_id", ondelete="CASCADE"),
        nullable=False
    )

    material_name = Column(String(150))
    quantity = Column(Integer, default=0)

    interaction = relationship(
        "Interaction",
        back_populates="materials"
    )