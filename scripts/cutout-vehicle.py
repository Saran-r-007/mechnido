"""Run background removal + export web-ready vehicle assets."""

import os
from PIL import Image
from rembg import remove, new_session

ROOT = r"C:\Users\DELL\Desktop\final website"
CROPS = os.path.join(ROOT, "public", "images", "crops")
OUT = os.path.join(ROOT, "public", "images", "vehicle")
os.makedirs(OUT, exist_ok=True)

session = new_session("u2net")

CUTOUTS = {
    "e-loader-hero": "hero",
    "e-loader-scene": "scene",
    "e-loader-studio": "studio",
    "colour-teal": "studio",
    "colour-grey-orange": "var-grey-orange",
    "colour-white-blue": "var-white-blue",
    "colour-red-black": "var-red-black",
    "colour-matte-black": "var-matte-black",
}


def trim(im):
    bbox = im.getbbox()
    if bbox:
        im = im.crop(bbox)
    return im


for name, source in CUTOUTS.items():
    src = Image.open(os.path.join(CROPS, f"{source}.png")).convert("RGB")
    cut = remove(src, session=session, post_process_mask=True)
    cut = trim(cut)
    # cap width at 1500 for web performance
    if cut.width > 1500:
        h = round(cut.height * 1500 / cut.width)
        cut = cut.resize((1500, h), Image.LANCZOS)
    path = os.path.join(OUT, f"{name}.webp")
    cut.save(path, "WEBP", quality=86, method=6)
    print(name, cut.size, f"{os.path.getsize(path)//1024} KB")

# rectangular photo cards -> webp (no cutout)
RECTS = {
    "detail-headlight": (45, 736, 285, 888),
    "detail-suspension": (310, 736, 540, 888),
    "detail-braking": (565, 736, 805, 888),
    "detail-cargo-bed": (830, 736, 1065, 888),
    "cargo-3x4": (1185, 675, 1420, 838),
    "cargo-4x5": (1450, 675, 1668, 838),
}
p2 = Image.open(os.path.join(CROPS, "hero.png"))  # placeholder, replaced below
import glob

p2path = sorted(glob.glob(os.path.join(ROOT, "public", "images", "extracted", "p2_*.png")))[0]
p2 = Image.open(p2path).convert("RGB")
for name, box in RECTS.items():
    im = p2.crop(box)
    path = os.path.join(OUT, f"{name}.webp")
    im.save(path, "WEBP", quality=84, method=6)
    print(name, im.size, f"{os.path.getsize(path)//1024} KB")

print("done")
