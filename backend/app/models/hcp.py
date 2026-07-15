from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from app.database.base import Base


class HCP(Base):
    __tablename__ = "hcp"

    hcp_id = Column(Integer, primary_key=True, index=True)
    hcp_name = Column(String(100), nullable=False)
    specialty = Column(String(100))
    hospital = Column(String(150))
    city = Column(String(100))
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    interactions = relationship(
        "Interaction",
        back_populates="hcp",
        cascade="all, delete"
    )