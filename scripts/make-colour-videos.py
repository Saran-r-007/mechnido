"""Generate one short looping MP4 per E-Loader colour variant.

Each video is a slow Ken-Burns push-in on the genuine catalogue cut-out,
composited over the interactive-stage backdrop so it drops straight into
VehicleStage without further layout work.
"""

from pathlib import Path

import numpy as np
from PIL import Image

import imageio.v2 as imageio

ROOT = Path(__file__).resolve().parents[1]
SRC_DIR = ROOT / "public" / "images" / "vehicle"
OUT_DIR = ROOT / "public" / "videos"

# stage backdrop (matches .vehicle-stage background ramp)
BG_TOP = (15, 17, 16)
BG_BOTTOM = (7, 9, 8)

WIDTH, HEIGHT = 1280, 720
FPS = 24
DURATION = 6.0  # seconds
ZOOM_START = 1.0
ZOOM_END = 1.12

COLOURS = [
    "colour-teal",
    "colour-grey-orange",
    "colour-white-blue",
    "colour-red-black",
    "colour-matte-black",
]


def make_background(width: int, height: int) -> Image.Image:
    top = np.array(BG_TOP, dtype=np.float32)
    bottom = np.array(BG_BOTTOM, dtype=np.float32)
    t = np.linspace(0.0, 1.0, height, dtype=np.float32)[:, None, None]
    ramp = top[None, None, :] * (1 - t) + bottom[None, None, :] * t
    ramp = np.broadcast_to(ramp, (height, width, 3))
    # subtle radial lift behind the vehicle
    yy, xx = np.mgrid[0:height, 0:width].astype(np.float32)
    cx, cy = width * 0.5, height * 0.46
    dist = np.sqrt(((xx - cx) / (width * 0.55)) ** 2 + ((yy - cy) / (height * 0.55)) ** 2)
    glow = np.clip(1.0 - dist, 0.0, 1.0) ** 2
    glow = glow[..., None] * np.array([28.0, 32.0, 31.0], dtype=np.float32)[None, None, :]
    frame = np.clip(ramp + glow, 0, 255).astype(np.uint8)
    return Image.fromarray(frame, mode="RGB")


def place_vehicle(bg: Image.Image, vehicle: Image.Image, scale: float, offset_x: float, offset_y: float) -> Image.Image:
    """Scale the cut-out and centre it with a soft drop shadow."""
    target_w = int(bg.width * 0.86 * scale)
    ratio = target_w / vehicle.width
    target_h = max(1, int(vehicle.height * ratio))
    resized = vehicle.resize((target_w, target_h), Image.Resampling.LANCZOS)

    # shadow: blurred alpha pushed down-right
    shadow_alpha = resized.getchannel("A").point(lambda a: int(a * 0.55))
    shadow = Image.new("RGBA", resized.size, (0, 0, 0, 0))
    shadow.putalpha(shadow_alpha)
    shadow = shadow.filter(__import__("PIL.ImageFilter", fromlist=["ImageFilter"]).GaussianBlur(18))

    canvas = bg.convert("RGBA")
    base_x = int((bg.width - target_w) / 2 + offset_x)
    base_y = int((bg.height - target_h) / 2 + offset_y)

    canvas.alpha_composite(shadow, (base_x + 14, base_y + 26))
    canvas.alpha_composite(resized, (base_x, base_y))
    return canvas.convert("RGB")


def ease_in_out(t: float) -> float:
    return t * t * (3 - 2 * t)


def render_colour(name: str) -> Path:
    src = SRC_DIR / f"{name}.webp"
    out = OUT_DIR / f"{name}.mp4"
    if not src.exists():
        raise FileNotFoundError(src)

    vehicle = Image.open(src).convert("RGBA")
    bg = make_background(WIDTH, HEIGHT)

    total = int(FPS * DURATION)
    out.parent.mkdir(parents=True, exist_ok=True)

    writer = imageio.get_writer(
        out,
        fps=FPS,
        codec="libx264",
        quality=8,
        macro_block_size=1,
        ffmpeg_params=["-pix_fmt", "yuv420p", "-movflags", "+faststart"],
    )
    try:
        for i in range(total):
            t = ease_in_out(i / max(total - 1, 1))
            scale = ZOOM_START + (ZOOM_END - ZOOM_START) * t
            # gentle lateral drift so the frame never feels frozen
            offset_x = (t - 0.5) * 18
            offset_y = (0.5 - t) * 10
            frame = place_vehicle(bg, vehicle, scale, offset_x, offset_y)
            writer.append_data(np.asarray(frame))
    finally:
        writer.close()

    size_mb = out.stat().st_size / (1024 * 1024)
    print(f"{out.name}: {total} frames, {size_mb:.2f} MB")
    return out


def main() -> None:
    for colour in COLOURS:
        render_colour(colour)
    print("done")


if __name__ == "__main__":
    main()
