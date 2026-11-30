"""Asset pipeline helpers: triangulation matting, door splitting, and WebP export."""
from __future__ import annotations

import os
from pathlib import Path
import numpy as np
from PIL import Image


def load_rgb(path: str | Path) -> np.ndarray:
    """Load an image as float32 RGB in [0, 255]."""
    return np.asarray(Image.open(path).convert("RGB"), dtype=np.float32)


def triangulate_matte(
    white_path: str | Path,
    black_path: str | Path,
    *,
    alpha_floor: float = 0.02,
    alpha_ceil: float = 0.985,
    gamma: float = 1.0,
) -> Image.Image:
    """Compute an RGBA master from paired white-bg and black-bg renders.

    Uses triangulation matting: alpha = 1 - mean(W - B) / 255.
    Unpremultiplies foreground colour from both B and W estimates to reduce compression noise.
    """
    w_img = Image.open(white_path).convert("RGB")
    b_img = Image.open(black_path).convert("RGB")
    if b_img.size != w_img.size:
        b_img = b_img.resize(w_img.size, Image.Resampling.LANCZOS)

    w = np.asarray(w_img, dtype=np.float32)
    b = np.asarray(b_img, dtype=np.float32)

    # Luminance-weighted difference preserves coloured translucent pixels better than single-channel
    diff = w - b
    lum_diff = (0.2126 * diff[..., 0] + 0.7152 * diff[..., 1] + 0.0722 * diff[..., 2]) / 255.0
    alpha = np.clip(1.0 - lum_diff, 0.0, 1.0)

    if gamma != 1.0:
        alpha = np.power(alpha, gamma)

    alpha[alpha < alpha_floor] = 0.0
    alpha[alpha > alpha_ceil] = 1.0

    safe_a = np.where(alpha > 0.005, alpha, 1.0)[..., None]
    fg_from_b = b / safe_a
    fg_from_w = (w - 255.0 * (1.0 - alpha[..., None])) / safe_a
    fg = np.clip(0.5 * (fg_from_b + fg_from_w), 0.0, 255.0)

    # Zero RGB where fully transparent so WebP doesn't encode invisible chroma noise
    fg[alpha <= 0.0] = 0.0

    rgba = np.dstack([fg, np.clip(alpha * 255.0, 0.0, 255.0)]).astype(np.uint8)
    return Image.fromarray(rgba, mode="RGBA")


def save_master_and_webp(
    img: Image.Image,
    master_path: str | Path,
    webp_path: str | Path,
    target_size: tuple[int, int],
    *,
    max_kb: int,
    start_quality: int = 90,
) -> tuple[int, int]:
    """Resize image to target_size, save PNG master, and save WebP under max_kb."""
    master_p = Path(master_path)
    webp_p = Path(webp_path)
    master_p.parent.mkdir(parents=True, exist_ok=True)
    webp_p.parent.mkdir(parents=True, exist_ok=True)

    resized = img.resize(target_size, Image.Resampling.LANCZOS)
    resized.save(master_p, format="PNG")

    q = start_quality
    while q >= 55:
        resized.save(webp_p, format="WEBP", quality=q, method=6, exact=False)
        size_kb = os.path.getsize(webp_p) // 1024
        if size_kb <= max_kb:
            return q, os.path.getsize(webp_p)
        q -= 4

    resized.save(webp_p, format="WEBP", quality=55, method=6, exact=False)
    return 55, os.path.getsize(webp_p)


def find_centre_seam_x(img: Image.Image, search_half_width: int = 24) -> int:
    """Locate the darkest/cleanest vertical seam near the horizontal centre."""
    gray = np.asarray(img.convert("L"), dtype=np.float32)
    h, w = gray.shape
    cx = w // 2
    lo = max(1, cx - search_half_width)
    hi = min(w - 1, cx + search_half_width)
    col_means = gray[int(h * 0.1) : int(h * 0.9), lo:hi].mean(axis=0)
    offset = int(np.argmin(col_means))
    return lo + offset


def split_doors(
    raw_path: str | Path,
    left_master: str | Path,
    right_master: str | Path,
    left_webp: str | Path,
    right_webp: str | Path,
    *,
    max_kb: int = 220,
) -> dict[str, int | str]:
    """Crop a 9:16 closed double door to 1:2, split at centre seam, resize each to 640x2560."""
    img = Image.open(raw_path).convert("RGB")
    w, h = img.size

    # Target aspect ratio 1:2 (two 1:4 door leaves side by side)
    target_w = min(w, int(round(h / 2)))
    target_h = target_w * 2
    left_crop = (w - target_w) // 2
    top_crop = (h - target_h) // 2
    cropped = img.crop((left_crop, top_crop, left_crop + target_w, top_crop + target_h))

    seam_x = find_centre_seam_x(cropped)
    left_leaf = cropped.crop((0, 0, seam_x, target_h))
    right_leaf = cropped.crop((seam_x, 0, target_w, target_h))

    lq, lbytes = save_master_and_webp(left_leaf, left_master, left_webp, (640, 2560), max_kb=max_kb)
    rq, rbytes = save_master_and_webp(right_leaf, right_master, right_webp, (640, 2560), max_kb=max_kb)

    return {
        "raw_size": f"{w}x{h}",
        "cropped_size": f"{target_w}x{target_h}",
        "seam_x": seam_x,
        "left_quality": lq,
        "left_bytes": lbytes,
        "right_quality": rq,
        "right_bytes": rbytes,
    }
