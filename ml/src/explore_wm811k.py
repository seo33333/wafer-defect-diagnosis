"""Explore WM-811K and save a reproducible dataset report.

The script intentionally keeps the raw pickle out of the repository. It accepts
the original LSWMD.pkl path and produces JSON/CSV/PNG reports locally.
"""

from __future__ import annotations

import argparse
import json
from collections import Counter
from pathlib import Path
from typing import Any

import matplotlib.pyplot as plt
import numpy as np
import pandas as pd


LABEL_COLUMN = "failureType"
MAP_COLUMN = "waferMap"


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Explore the WM-811K dataset")
    parser.add_argument("--input", required=True, type=Path, help="Path to LSWMD.pkl")
    parser.add_argument("--output", type=Path, default=Path("reports"))
    return parser.parse_args()


def load_dataset(path: Path) -> pd.DataFrame:
    if not path.exists():
        raise FileNotFoundError(f"Dataset not found: {path}")
    frame = pd.read_pickle(path)
    missing = {LABEL_COLUMN, MAP_COLUMN} - set(frame.columns)
    if missing:
        raise ValueError(f"Missing expected columns: {sorted(missing)}")
    return frame


def map_shape(value: Any) -> tuple[int, int]:
    array = np.asarray(value)
    return int(array.shape[0]), int(array.shape[1])


def summarize(frame: pd.DataFrame) -> dict[str, Any]:
    labels = frame[LABEL_COLUMN].fillna("Unknown").astype(str)
    shapes = frame[MAP_COLUMN].map(map_shape)
    duplicate_count = int(frame[MAP_COLUMN].map(lambda x: np.asarray(x).tobytes()).duplicated().sum())
    distribution = labels.value_counts(dropna=False)
    return {
        "total_maps": int(len(frame)),
        "labeled_maps": int((labels != "None").sum()),
        "unlabeled_or_none_maps": int((labels == "None").sum()),
        "unique_shapes": int(shapes.nunique()),
        "duplicate_maps": duplicate_count,
        "class_distribution": {str(k): int(v) for k, v in distribution.items()},
        "shape_distribution": {f"{h}x{w}": int(v) for (h, w), v in Counter(shapes).items()},
    }


def save_reports(frame: pd.DataFrame, summary: dict[str, Any], output: Path) -> None:
    output.mkdir(parents=True, exist_ok=True)
    (output / "dataset_summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")

    class_counts = frame[LABEL_COLUMN].fillna("Unknown").astype(str).value_counts().rename_axis("failure_type").reset_index(name="count")
    class_counts["ratio"] = class_counts["count"] / len(frame)
    class_counts.to_csv(output / "class_distribution.csv", index=False)

    plt.figure(figsize=(10, 5))
    plt.bar(class_counts["failure_type"], class_counts["count"], color="#46d2bb")
    plt.title("WM-811K Failure Type Distribution")
    plt.xlabel("Failure type")
    plt.ylabel("Count")
    plt.xticks(rotation=35, ha="right")
    plt.tight_layout()
    plt.savefig(output / "class_distribution.png", dpi=150)
    plt.close()


def main() -> None:
    args = parse_args()
    frame = load_dataset(args.input)
    summary = summarize(frame)
    save_reports(frame, summary, args.output)
    print(json.dumps(summary, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
