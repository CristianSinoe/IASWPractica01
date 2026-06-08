from typing import Any, Dict, List

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from .predictor import predict_records


class PredictRequest(BaseModel):
    records: List[Dict[str, Any]] = Field(
        ..., min_length=1, description="Input records to run predictions on."
    )


app = FastAPI(
    title="Student Dropout Prediction API",
    description="HTTP API for the trained scikit-learn dropout model.",
    version="2.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health() -> Dict[str, str]:
    return {"status": "ok"}


@app.post("/predict")
def predict_endpoint(payload: PredictRequest) -> Dict[str, Any]:
    try:
        pred_df = predict_records(payload.records)
    except FileNotFoundError as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail=f"Unexpected prediction error: {exc}",
        ) from exc

    return {
        "count": int(pred_df.shape[0]),
        "predictions": pred_df.to_dict(orient="records"),
    }
