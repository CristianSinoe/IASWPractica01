from datetime import datetime
from typing import Dict, List

import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.tree import DecisionTreeClassifier

from .config import (
    BEST_MODEL_METRICS_PATH,
    BEST_MODEL_PATH,
    CLASSIFICATION_REPORT_PATH,
    CONFUSION_MATRIX_PATH,
    DATASET_SUMMARY_PATH,
    METRICS_SUMMARY_PATH,
    RANDOM_STATE,
    TEST_SIZE,
    TRAINING_METADATA_PATH,
)
from .data_loader import dataset_summary, load_dataset
from .evaluate import (
    classification_report_dict,
    compute_confusion,
    compute_metrics,
)
from .preprocessing import (
    build_model_pipeline,
    build_preprocessor,
    infer_feature_types,
    split_features_target,
)
from .utils import save_dataframe, save_json, setup_logging


def model_registry() -> Dict[str, object]:
    return {
        "LogisticRegression": LogisticRegression(
            max_iter=1000, solver="lbfgs"
        ),
        "DecisionTree": DecisionTreeClassifier(random_state=RANDOM_STATE),
        "RandomForest": RandomForestClassifier(
            n_estimators=200, random_state=RANDOM_STATE
        ),
        "KNeighbors": KNeighborsClassifier(n_neighbors=5),
    }


def select_best_model(results: List[Dict[str, object]]) -> Dict[str, object]:
    complexity_rank = {
        "LogisticRegression": 1,
        "DecisionTree": 2,
        "KNeighbors": 3,
        "RandomForest": 4,
    }

    sorted_results = sorted(
        results,
        key=lambda r: (
            r["f1_macro"],
            r["recall_macro"],
            -complexity_rank.get(r["model"], 99),
        ),
        reverse=True,
    )
    return sorted_results[0]


def main() -> None:
    logger = setup_logging("train")

    df = load_dataset()
    summary = dataset_summary(df)
    save_json(summary, DATASET_SUMMARY_PATH)
    logger.info("Dataset summary saved.")

    X, y = split_features_target(df)
    numeric_cols, categorical_cols = infer_feature_types(X)

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=TEST_SIZE,
        random_state=RANDOM_STATE,
        stratify=y,
    )

    models = model_registry()
    results: List[Dict[str, object]] = []
    fitted_pipelines: Dict[str, object] = {}

    for model_name, model in models.items():
        preprocessor = build_preprocessor(numeric_cols, categorical_cols)
        pipeline = build_model_pipeline(preprocessor, model)

        pipeline.fit(X_train, y_train)
        y_pred = pipeline.predict(X_test)

        metrics = compute_metrics(y_test, y_pred)
        result_row = {"model": model_name, **metrics}
        results.append(result_row)
        fitted_pipelines[model_name] = pipeline

        logger.info(
            "Model %s | f1_macro=%.4f | recall_macro=%.4f",
            model_name,
            metrics["f1_macro"],
            metrics["recall_macro"],
        )

    results_df = pd.DataFrame(results).sort_values(
        by=["f1_macro", "recall_macro"], ascending=False
    )
    save_dataframe(results_df, METRICS_SUMMARY_PATH)
    logger.info("Metrics summary saved.")

    best = select_best_model(results)
    best_model_name = best["model"]
    best_pipeline = fitted_pipelines[best_model_name]

    y_best_pred = best_pipeline.predict(X_test)
    labels = sorted(y.unique().astype(str))
    confusion = compute_confusion(y_test, y_best_pred, labels=labels)
    report = classification_report_dict(y_test, y_best_pred, labels=labels)

    confusion_df = pd.DataFrame(confusion, index=labels, columns=labels)
    save_dataframe(confusion_df, CONFUSION_MATRIX_PATH)

    save_json(report, CLASSIFICATION_REPORT_PATH)

    best_metrics_payload = {
        "model": best_model_name,
        "metrics": {
            "accuracy": best["accuracy"],
            "precision_macro": best["precision_macro"],
            "recall_macro": best["recall_macro"],
            "f1_macro": best["f1_macro"],
        },
        "labels": labels,
        "confusion_matrix_path": str(CONFUSION_MATRIX_PATH.name),
        "classification_report_path": str(CLASSIFICATION_REPORT_PATH.name),
    }
    save_json(best_metrics_payload, BEST_MODEL_METRICS_PATH)

    from joblib import dump

    dump(best_pipeline, BEST_MODEL_PATH)

    training_metadata = {
        "timestamp": datetime.utcnow().isoformat() + "Z",
        "random_state": RANDOM_STATE,
        "test_size": TEST_SIZE,
        "best_model": best_model_name,
        "train_rows": int(X_train.shape[0]),
        "test_rows": int(X_test.shape[0]),
        "numeric_features": numeric_cols,
        "categorical_features": categorical_cols,
        "dataset_summary": summary,
    }
    save_json(training_metadata, TRAINING_METADATA_PATH)

    logger.info("Best model saved to %s", BEST_MODEL_PATH)


if __name__ == "__main__":
    main()
