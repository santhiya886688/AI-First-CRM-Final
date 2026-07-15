from datetime import date
from typing import Optional

from pydantic import BaseModel, ConfigDict


class FollowUpBase(BaseModel):
    followup_action: Optional[str] = None
    ai_suggested_followup: Optional[str] = None
    followup_date: Optional[date] = None
    status: Optional[str] = None


class FollowUpCreate(FollowUpBase):
    pass


class FollowUpResponse(FollowUpBase):
    followup_id: int

    model_config = ConfigDict(from_attributes=True)