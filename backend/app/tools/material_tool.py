from sqlalchemy.orm import Session

from app.models.material import Material


def get_material_history(db: Session, interaction_id: int):
    materials = (
        db.query(Material)
        .filter(Material.interaction_id == interaction_id)
        .all()
    )

    if not materials:
        return []

    result = []

    for material in materials:
        result.append(
            {
                "material_id": material.material_id,
                "material_name": material.material_name,
                "quantity": material.quantity
            }
        )

    return result


def recommend_materials(specialty: str):
    recommendations = {
        "Cardiology": [
            "Cardiology Product Brochure",
            "Clinical Trial Report",
            "Patient Education Leaflet"
        ],
        "Diabetology": [
            "Diabetes Management Guide",
            "Insulin Brochure",
            "Diet Chart"
        ],
        "Neurology": [
            "Neurology Product Brochure",
            "Clinical Evidence Booklet"
        ]
    }

    return recommendations.get(
        specialty,
        ["General Product Brochure"]
    )