from pydantic import BaseModel, ConfigDict
from typing import Optional


class HCPBase(BaseModel):
    hcp_name: str
    specialty: Optional[str] = None
    hospital: Optional[str] = None
    city: Optional[str] = None


class HCPCreate(HCPBase):
    pass


class HCPUpdate(HCPBase):
    pass


class HCPResponse(HCPBase):
    hcp_id: int

    model_config = ConfigDict(from_attributes=True)