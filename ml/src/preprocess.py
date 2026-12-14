"""Preprocessing utilities for wafer maps."""

from __future__ import annotations

import numpy as np
from PIL import Image


def resize_nearest(wafer_map: np.ndarray, size: tuple[int, int] = (64, 64)) -> np.ndarray:
    """Resize discrete die states without creating artificial labels."""
    image = Image.fromarray(np.asarray(wafer_map).astype(np.uint8))
    return np.asarray(image.resize(size, Image.Resampling.NEAREST), dtype=np.uint8)


def to_three_channel(wafer_map: np.ndarray) -> np.ndarray:
    """Convert 0=outside, 1=pass, 2=fail into outside/pass/fail channels."""
    values = np.asarray(wafer_map)
    return np.stack([values == 0, values == 1, values == 2], axis=0).astype(np.float32)


def preprocess_wafer(wafer_map: np.ndarray, size: tuple[int, int] = (64, 64)) -> np.ndarray:
    resized = resize_nearest(wafer_map, size)
    return to_three_channel(resized)
