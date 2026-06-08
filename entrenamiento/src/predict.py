import argparse
import json
from pathlib import Path
from typing import List

import pandas as pd
from joblib import load

from .config import BEST_MODEL_PATH, DATASET_PATH, OUTPUT_DIR, TARGET_COL
from .data_loader import load_dataset
from .utils import save_dataframe, setup_logging


def load_input_from_json(path: Path) -> pd.DataFrame:
    with path.open("r", encoding="utf-8") as f:
        payload = json.load(f)

    if isinstance(payload, dict):
        records = [payload]
    elif isinstance(payload, list):
        records = payload
    else:
        raise ValueError("JSON input must be an object or a list of objects.")

    return pd.DataFrame.from_records(records)


def load_input_from_csv(path: Path) -> pd.DataFrame:
    return pd.read_csv(path)


def sample_input() -> pd.DataFrame:
    df = load_dataset(DATASET_PATH)
    sample = df.drop(columns=[TARGET_COL]).head(5).copy()
    return sample


def predict(df: pd.DataFrame, model) -> pd.DataFrame:
    if TARGET_COL in df.columns:
        df = df.drop(columns=[TARGET_COL])

    preds = model.predict(df)
    output = pd.DataFrame({"prediction": preds})

    if hasattr(model, "predict_proba"):
        proba = model.predict_proba(df)
        classes = model.classes_.tolist()
        proba_df = pd.DataFrame(proba, columns=[f"proba_{c}" for c in classes])
        output = pd.concat([output, proba_df], axis=1)

    return output


def build_arg_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description="Predict student dropout risk")
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--input-csv", type=str, help="Path to input CSV")
    group.add_argument("--input-json", type=str, help="Path to input JSON")
    group.add_argument(
        "--example", action="store_true", help="Use a small sample from dataset"
    )
    parser.add_argument(
        "--model-path",
        type=str,
        default=str(BEST_MODEL_PATH),
        help="Path to trained model joblib",
    )
    parser.add_argument(
        "--output",
        type=str,
        default="",
        help="Output CSV path for predictions",
    )
    return parser


def main() -> None:
    logger = setup_logging("predict")
    parser = build_arg_parser()
    args = parser.parse_args()

    model = load(args.model_path)

    if args.input_csv:
        df = load_input_from_csv(Path(args.input_csv))
        default_output = OUTPUT_DIR / "predictions.csv"
    elif args.input_json:
        df = load_input_from_json(Path(args.input_json))
        default_output = OUTPUT_DIR / "predictions.csv"
    else:
        df = sample_input()
        default_output = OUTPUT_DIR / "predictions_sample.csv"

    preds = predict(df, model)
    output_path = Path(args.output) if args.output else default_output
    save_dataframe(preds, output_path)

    logger.info("Predictions saved to %s", output_path)
    logger.info("Preview:\n%s", preds.head(10).to_string(index=False))


if __name__ == "__main__":
    main()
