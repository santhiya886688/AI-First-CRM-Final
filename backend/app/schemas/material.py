from pydantic import BaseModel, ConfigDict
from typing import Optional


class MaterialBase(BaseModel):
    material_name: str
    quantity: Optional[int] = 0


class MaterialCreate(MaterialBase):
    pass


class MaterialResponse(MaterialBase):
    material_id: int

    model_config = ConfigDict(from_attributes=True)