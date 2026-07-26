from fastapi import APIRouter
from app.models.schema import SummarizeRequest
from app.services.ai_service import generate_summary


router = APIRouter()


@router.post("/summarize")
def summarize(data: SummarizeRequest):

    summary = generate_summary(data.text)

    return {
        "summary": summary
    }