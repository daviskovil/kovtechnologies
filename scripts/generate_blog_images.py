"""Diagram thumbnails for blog posts, from src/content/blog-visuals.json -> public/blog/<slug>.png"""
import json
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "blog"
OUT.mkdir(parents=True, exist_ok=True)
W, H = 1200, 675
NAVY, COBALT, FLAME, WHITE, SOFT = (13, 16, 56), (30, 34, 180), (255, 90, 0), (255, 255, 255), (185, 190, 240)


def font(size, bold=True):
    return ImageFont.truetype("C:/Windows/Fonts/" + ("segoeuib.ttf" if bold else "segoeui.ttf"), size)


def wrap(d, text, f, width):
    lines, cur = [], ""
    for word in text.split():
        t = (cur + " " + word).strip()
        if d.textlength(t, font=f) <= width or not cur:
            cur = t
        else:
            lines.append(cur)
            cur = word
    return lines + [cur]


def centred(d, x, y, width, text, f, fill):
    for line in wrap(d, text, f, width):
        d.text((x + (width - d.textlength(line, font=f)) / 2, y), line, font=f, fill=fill)
        y += f.size + 8


for slug, v in json.loads((ROOT / "src/content/blog-visuals.json").read_text(encoding="utf8")).items():
    img = Image.new("RGB", (W, H), NAVY)
    d = ImageDraw.Draw(img)
    for y in range(30, H, 36):
        for x in range(30, W, 36):
            d.ellipse([x, y, x + 2, y + 2], fill=(42, 47, 105))
    d.rounded_rectangle([W / 2 - 70, 46, W / 2 + 70, 60], 7, fill=FLAME)
    centred(d, 60, 90, W - 120, v["title"], font(60), WHITE)
    p, st = v["points"], v["style"]
    if st == "steps":
        for i, label in enumerate(p):
            x = 60 + i * 276
            d.rounded_rectangle([x, 290, x + 252, 530], 18, fill=(24, 29, 88), outline=FLAME if i % 2 else (110, 118, 235), width=3)
            d.ellipse([x + 92, 320, x + 160, 388], fill=FLAME if i % 2 else COBALT)
            centred(d, x + 92, 330, 68, str(i + 1), font(34), WHITE)
            centred(d, x + 12, 420, 228, label, font(32), WHITE)
            if i < 3:
                d.polygon([(x + 256, 398), (x + 272, 410), (x + 256, 422)], fill=SOFT)
    elif st == "versus":
        for i, x in enumerate((70, 650)):
            c = (110, 118, 235) if i == 0 else FLAME
            d.rounded_rectangle([x, 270, x + 480, 540], 20, fill=(24, 29, 88), outline=c, width=3)
            centred(d, x + 20, 320, 440, p[i * 2], font(46), WHITE)
            d.rounded_rectangle([x + 180, 400, x + 300, 412], 6, fill=c)
            centred(d, x + 20, 450, 440, p[i * 2 + 1], font(32, False), SOFT)
        d.ellipse([555, 360, 645, 450], fill=FLAME)
        centred(d, 555, 381, 90, "VS", font(32), WHITE)
    else:
        for i, label in enumerate(p):
            y = 230 + i * 98
            d.rounded_rectangle([210, y, 990, y + 80], 14, fill=(24, 29, 88))
            d.rectangle([210, y + 8, 220, y + 72], fill=FLAME if i % 2 == 0 else (110, 118, 235))
            d.text((250, y + 18), f"{i + 1:02d}", font=font(32), fill=FLAME)
            d.text((340, y + 18), label, font=font(32), fill=WHITE)
    d.text((60, H - 58), "KOV Technologies", font=font(24), fill=SOFT)
    img.save(OUT / f"{slug}.png", optimize=True)
print("done")
