from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parents[1]
DATA_DIR = ROOT_DIR / "data"
DATASET_PATH = DATA_DIR / "dataset.csv"
OUTPUT_DIR = ROOT_DIR / "outputs"
MODELS_DIR = ROOT_DIR / "models"

TARGET_COL = "Target"
RANDOM_STATE = 42
TEST_SIZE = 0.2

METRICS_SUMMARY_PATH = OUTPUT_DIR / "metrics_summary.csv"
BEST_MODEL_METRICS_PATH = OUTPUT_DIR / "best_model_metrics.json"
CLASSIFICATION_REPORT_PATH = OUTPUT_DIR / "classification_report.json"
CONFUSION_MATRIX_PATH = OUTPUT_DIR / "confusion_matrix.csv"
DATASET_SUMMARY_PATH = OUTPUT_DIR / "dataset_summary.json"
TRAINING_METADATA_PATH = OUTPUT_DIR / "training_metadata.json"

BEST_MODEL_PATH = MODELS_DIR / "best_model.joblib"
