from sqlalchemy.orm import Session

from app.models.hcp import HCP


def search_hcp(db: Session, doctor_name: str):
    doctor = (
        db.query(HCP)
        .filter(HCP.hcp_name.ilike(f"%{doctor_name}%"))
        .first()
    )

    if not doctor:
        return {
            "message": "Doctor not found"
        }

    return {
        "hcp_id": doctor.hcp_id,
        "hcp_name": doctor.hcp_name,
        "specialty": doctor.specialty,
        "hospital": doctor.hospital,
        "city": doctor.city
    }