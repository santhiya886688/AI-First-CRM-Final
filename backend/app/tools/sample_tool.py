from sqlalchemy.orm import Session

from app.models.sample import Sample


def get_sample_history(db: Session, interaction_id: int):
    samples = (
        db.query(Sample)
        .filter(Sample.interaction_id == interaction_id)
        .all()
    )

    if not samples:
        return []

    result = []

    for sample in samples:
        result.append(
            {
                "sample_id": sample.sample_id,
                "sample_name": sample.sample_name,
                "quantity": sample.quantity
            }
        )

    return result


def recommend_samples(specialty: str):
    recommendations = {
        "Cardiology": [
            "Cardio Tablet Sample",
            "Blood Pressure Sample Kit"
        ],
        "Diabetology": [
            "Insulin Sample",
            "Glucose Monitoring Kit"
        ],
        "Neurology": [
            "Neuro Tablet Sample",
            "Brain Health Kit"
        ]
    }

    return recommendations.get(
        specialty,
        ["General Medicine Sample"]
    )