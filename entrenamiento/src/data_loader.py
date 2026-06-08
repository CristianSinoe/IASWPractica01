from typing import Dict, List

import pandas as pd

from .config import DATASET_PATH, TARGET_COL


def load_dataset(path=DATASET_PATH) -> pd.DataFrame:
    df = pd.read_csv(path)
    if df.empty:
        raise ValueError("Dataset is empty.")
    if TARGET_COL not in df.columns:
        raise ValueError(f"Missing target column: {TARGET_COL}")
    return df


def dataset_summary(df: pd.DataFrame) -> Dict[str, object]:
    target_values = df[TARGET_COL].value_counts(dropna=False)
    classes: List[str] = list(target_values.index.astype(str))
    return {
        "rows": int(df.shape[0]),
        "columns": int(df.shape[1]),
        "target": TARGET_COL,
        "classes": classes,
        "class_counts": {str(k): int(v) for k, v in target_values.items()},
    }
