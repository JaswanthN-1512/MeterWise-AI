from fastapi import APIRouter, HTTPException, status

from app.schemas.analysis import AnalyzeResponse
from app.schemas.workload import AnalyzeRequest
from app.services.cost_engine import InvalidModelCatalogError, analyze_workloads

router = APIRouter(tags=["analyze"])


@router.post("/api/analyze", response_model=AnalyzeResponse)
def analyze_workloads_endpoint(payload: AnalyzeRequest) -> AnalyzeResponse:
    """Run deterministic cost and optimization analysis across workload lines."""
    try:
        return analyze_workloads(payload.workloads)
    except InvalidModelCatalogError as exc:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=str(exc),
        ) from exc
