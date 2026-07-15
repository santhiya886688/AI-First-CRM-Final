from typing import List

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.hcp import HCP
from app.schemas.hcp import HCPCreate, HCPResponse, HCPUpdate

router = APIRouter(
    prefix="/hcp",
    tags=["HCP"]
)


@router.post("/", response_model=HCPResponse)
def create_hcp(hcp: HCPCreate, db: Session = Depends(get_db)):
    new_hcp = HCP(**hcp.model_dump())

    db.add(new_hcp)
    db.commit()
    db.refresh(new_hcp)

    return new_hcp


@router.get("/", response_model=List[HCPResponse])
def get_all_hcp(db: Session = Depends(get_db)):
    return db.query(HCP).all()


@router.get("/{hcp_id}", response_model=HCPResponse)
def get_hcp(hcp_id: int, db: Session = Depends(get_db)):
    hcp = db.query(HCP).filter(HCP.hcp_id == hcp_id).first()

    if not hcp:
        raise HTTPException(status_code=404, detail="HCP not found")

    return hcp


@router.put("/{hcp_id}", response_model=HCPResponse)
def update_hcp(
    hcp_id: int,
    updated_hcp: HCPUpdate,
    db: Session = Depends(get_db)
):
    hcp = db.query(HCP).filter(HCP.hcp_id == hcp_id).first()

    if not hcp:
        raise HTTPException(status_code=404, detail="HCP not found")

    for key, value in updated_hcp.model_dump().items():
        setattr(hcp, key, value)

    db.commit()
    db.refresh(hcp)

    return hcp


@router.delete("/{hcp_id}")
def delete_hcp(hcp_id: int, db: Session = Depends(get_db)):
    hcp = db.query(HCP).filter(HCP.hcp_id == hcp_id).first()

    if not hcp:
        raise HTTPException(status_code=404, detail="HCP not found")

    db.delete(hcp)
    db.commit()

    return {"message": "HCP deleted successfully"}