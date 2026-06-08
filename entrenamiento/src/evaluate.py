from typing import Dict, List
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix,
    f1_score,
    precision_score,
    recall_score,
)


def compute_metrics(y_true, y_pred) -> Dict[str, float]:
    return {
        "accuracy": float(accuracy_score(y_true, y_pred)),
        "precision_macro": float(
            precision_score(y_true, y_pred, average="macro", zero_division=0)
        ),
        "recall_macro": float(
            recall_score(y_true, y_pred, average="macro", zero_division=0)
        ),
        "f1_macro": float(f1_score(y_true, y_pred, average="macro", zero_division=0)),
    }


def compute_confusion(y_true, y_pred, labels: List[str]):
    return confusion_matrix(y_true, y_pred, labels=labels)


def classification_report_dict(y_true, y_pred, labels: List[str]) -> Dict[str, object]:
    return classification_report(
        y_true, y_pred, labels=labels, output_dict=True, zero_division=0
    )
