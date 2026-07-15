from sqlalchemy.orm import Session

from app.agent.graph import graph
from app.tools.hcp_tool import search_hcp
from app.tools.material_tool import recommend_materials
from app.tools.sample_tool import recommend_samples
from app.tools.followup_tool import recommend_followup


def generate_ai_summary(
    db: Session,
    doctor_name: str,
    specialty: str,
    interaction_text: str,
    sentiment: str = "positive"
):
    doctor = search_hcp(db, doctor_name)

    materials = recommend_materials(specialty)

    samples = recommend_samples(specialty)

    followup = recommend_followup(sentiment)

    prompt = f"""
You are an AI Pharmaceutical CRM Assistant.

Doctor Details:
{doctor}

Recommended Materials:
{materials}

Recommended Samples:
{samples}

Follow-up Recommendation:
{followup}

Interaction:
{interaction_text}

Generate:

1. Professional Summary
2. Doctor Sentiment
3. Next Best Action
"""

    result = graph.invoke(
        {
            "input": prompt
        }
    )

    return {
        "summary": result["output"],
        "doctor": doctor,
        "materials": materials,
        "samples": samples,
        "followup": followup
    }