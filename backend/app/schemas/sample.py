from pydantic import BaseModel, ConfigDict
from typing import Optional


class SampleBase(BaseModel):
    sample_name: str
    quantity: Optional[int] = 0


class SampleCreate(SampleBase):
    pass


class SampleResponse(SampleBase):
    sample_id: int

    model_config = ConfigDict(from_attributes=True)