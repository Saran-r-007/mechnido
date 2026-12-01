"""Extract and optimise the supplied MECHNIDO E-Loader reference imagery.

Source: Mechnido_E_Loader_5_Page_Catalogue_Print.pdf (user-supplied reference).
Produces web-ready assets in public/images/.
"""

import os
from PIL import Image

ROOT = r"C:\Users\DELL\Desktop\final website"
EXTRACTED = os.path.join(ROOT, "public", "images", "extracted")
CROPS = os.path.join(ROOT, "public", "images", "crops")
OUT = os.path.join(ROOT, "public", "images")
os.makedirs(CROPS, exist_ok=True)


def page(n, idx=0):
    import glob
    hits = sorted(glob.glob(os.path.join(EXTRACTED, f"p{n}_*.png")))
    return Image.open(hits[idx]).convert("RGB")


p1, p2, p3, p5 = page(1), page(2), page(3), page(5)

# ---------------------------------------------------------------- raw crops
crops = {
    "hero": (p1, (500, 95, 1671, 800)),
    "scene": (p5, (40, 230, 895, 810)),
    "studio": (p3, (40, 150, 920, 750)),
    "var-grey-orange": (p3, (920, 185, 1275, 425)),
    "var-white-blue": (p3, (1290, 185, 1650, 425)),
    "var-red-black": (p3, (1010, 515, 1315, 775)),
    "var-matte-black": (p3, (1325, 515, 1645, 775)),
}

for name, (img, box) in crops.items():
    img.crop(box).save(os.path.join(CROPS, f"{name}.png"))
    print("crop", name, box)

# detail thumbnails (rectangular photo cards, keep background)
detail_row = p2.crop((30, 685, 1070, 855))
detail_boxes = {
    "detail-headlight": (5, 7, 245, 163),
    "detail-suspension": (265, 7, 505, 163),
    "detail-braking": (528, 7, 768, 163),
    "detail-cargo-bed": (792, 7, 1032, 163),
}
for name, box in detail_boxes.items():
    detail_row.crop(box).save(os.path.join(CROPS, f"{name}.png"))
    print("crop", name, box)

cargo_a = p2.crop((1100, 695, 1360, 805))
cargo_b = p2.crop((1390, 695, 1650, 805))
cargo_a.save(os.path.join(CROPS, "cargo-3x4.png"))
cargo_b.save(os.path.join(CROPS, "cargo-4x5.png"))
print("crop cargo beds")

# contact sheet for review
names = list(crops) + list(detail_boxes) + ["cargo-3x4", "cargo-4x5"]
thumbs = []
for name in names:
    im = Image.open(os.path.join(CROPS, f"{name}.png"))
    im.thumbnail((320, 320))
    thumbs.append((name, im))
cols = 4
rows = (len(thumbs) + cols - 1) // cols
sheet = Image.new("RGB", (cols * 330, rows * 340), (30, 30, 30))
for i, (name, im) in enumerate(thumbs):
    x = (i % cols) * 330 + 5
    y = (i // cols) * 340 + 5
    sheet.paste(im, (x, y))
sheet.save(os.path.join(CROPS, "_contact_sheet.png"))
print("contact sheet saved")
