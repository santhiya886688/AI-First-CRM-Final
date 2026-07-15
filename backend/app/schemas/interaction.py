from datetime import date, time
from typing import List, Optional

from pydantic import BaseModel, ConfigDict

from app.schemas.material import MaterialCreate, MaterialResponse
from app.schemas.sample import SampleCreate, SampleResponse
from app.schemas.follow_up import FollowUpCreate, FollowUpResponse


class InteractionBase(BaseModel):
    hcp_id: int
    interaction_type: str
    interaction_date: date
    interaction_time: time

    attendees: Optional[str] = None
    topics_discussed: Optional[str] = None
    ai_summary: Optional[str] = None
    sentiment: Optional[str] = None
    outcomes: Optional[str] = None


class InteractionCreate(InteractionBase):
    materials: List[MaterialCreate] = []
    samples: List[SampleCreate] = []
    followups: List[FollowUpCreate] = []


class InteractionResponse(InteractionBase):
    interaction_id: int

    materials: List[MaterialResponse] = []
    samples: List[SampleResponse] = []
    followups: List[FollowUpResponse] = []

    model_config = ConfigDict(from_attributes=True)