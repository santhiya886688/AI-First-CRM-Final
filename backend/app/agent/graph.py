from langgraph.graph import StateGraph, END
from typing import TypedDict

from app.agent.llm import llm


class CRMState(TypedDict):
    input: str
    output: str


def generate_summary(state: CRMState):
    response = llm.invoke(state["input"])

    return {
        "output": response.content
    }


workflow = StateGraph(CRMState)

workflow.add_node("summary", generate_summary)

workflow.set_entry_point("summary")

workflow.add_edge("summary", END)

graph = workflow.compile()