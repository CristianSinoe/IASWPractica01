from functools import lru_cache
from typing import Any, Dict

import pandas as pd
from joblib import load

from .config import MODEL_PATH


@lru_cache(maxsize=1)
def load_model():
    if not MODEL_PATH.exists():
        raise FileNotFoundError(
            f"Model file not found: {MODEL_PATH}. Run the training service first."
        )
    return load(MODEL_PATH)


def predict_records(records: list[Dict[str, Any]]) -> pd.DataFrame:
    model = load_model()
    input_df = pd.DataFrame.from_records(records)
    if input_df.empty:
        raise ValueError("No valid records were provided.")

    expected_cols = getattr(model, "feature_names_in_", None)
    if expected_cols is not None:
        missing_cols = [col for col in expected_cols if col not in input_df.columns]
        if missing_cols:
            raise ValueError(
                "Missing required feature columns: "
                + ", ".join(missing_cols[:10])
                + ("..." if len(missing_cols) > 10 else "")
            )

    preds = model.predict(input_df)
    output = pd.DataFrame({"prediction": preds})

    if hasattr(model, "predict_proba"):
        proba = model.predict_proba(input_df)
        classes = model.classes_.tolist()
        proba_df = pd.DataFrame(proba, columns=[f"proba_{c}" for c in classes])
        output = pd.concat([output, proba_df], axis=1)

    return output
