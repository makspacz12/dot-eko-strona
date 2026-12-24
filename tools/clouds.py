"""Generate a horizontally tileable soft cloud texture with transparency for the sky background."""
import sys
from pathlib import Path

import cv2
import numpy as np

W, H = 1200, 480
rng = np.random.default_rng(11)


def octave(cells_x: int, cells_y: int) -> np.ndarray:
    # Random grid that repeats in x, upscaled smoothly: one octave of value noise
    grid = rng.random((cells_y + 3, cells_x), dtype=np.float32)
    grid = np.concatenate([grid, grid[:, :3]], axis=1)  # wrap columns so the upscaled field tiles
    big = cv2.resize(grid, (int(W * (cells_x + 3) / cells_x), H), interpolation=cv2.INTER_CUBIC)
    return big[:, :W]


field = np.zeros((H, W), np.float32)
amp, total = 1.0, 0.0
for cx, cy in ((4, 2), (8, 4), (16, 7), (32, 13), (64, 26)):
    field += amp * octave(cx, cy)
    total += amp
    amp *= 0.5
field /= total

# Clouds are flatter than they are tall and thin out towards the bottom of the texture
y = np.linspace(0, 1, H, dtype=np.float32)[:, None]
envelope = np.clip(1.15 - 0.9 * y, 0, 1) * np.clip(y * 6, 0, 1)
lo, hi = 0.50, 0.68
alpha = np.clip((field - lo) / (hi - lo), 0, 1)
alpha = alpha * alpha * (3 - 2 * alpha) * envelope
alpha = cv2.GaussianBlur(alpha, (0, 0), 2)

# White with a faint warm underside
shade = np.clip((field - lo) / (hi - lo), 0, 1)
rgb = np.empty((H, W, 3), np.float32)
rgb[..., 2] = 255                     # R (OpenCV is BGR)
rgb[..., 1] = 250 + 5 * shade         # G
rgb[..., 0] = 243 + 12 * shade        # B
out = np.dstack([rgb, alpha[..., None] * 255]).astype(np.uint8)

dest = Path(sys.argv[1])
cv2.imwrite(str(dest), out, [cv2.IMWRITE_WEBP_QUALITY, 46])
print(dest, dest.stat().st_size // 1024, "KB")

# Preview on a sky gradient for a quick look
sky = np.zeros((H, W, 3), np.float32)
top, bottom = np.array([242, 214, 187], np.float32), np.array([248, 241, 234], np.float32)  # BGR
sky[:] = top + (bottom - top) * y[..., None]
a = alpha[..., None]
cv2.imwrite(str(dest.with_name("clouds-preview.jpg")), (sky * (1 - a) + rgb * a).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 80])
