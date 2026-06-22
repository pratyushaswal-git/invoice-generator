"""
Generate the social/link-preview image (Open Graph + Twitter card).

Output: public/og-image.png  — 1200×630 PNG, ~150-300 KB.
Run:    python -X utf8 scripts/build-og-image.py   (or `npm run og`)

Composition mirrors the pitch-deck cover: soft brand gradient + logo +
wordmark + headline + a framed editor screenshot on the right.
Uses the same Inter cache as build-pitch-pdf.py.
"""

from __future__ import annotations
import io
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SHOTS = ROOT / "public" / "shots"
OUT = ROOT / "public" / "og-image.png"
FONT_CACHE = ROOT / ".cache" / "fonts"

W, H = 1200, 630

# ── Brand palette (mirrors tailwind.config.js) ──
INK        = (17, 24, 39)        # gray-900
INK_SOFT   = (55, 65, 81)        # gray-700
GRAY_500   = (107, 114, 128)
GRAY_400   = (156, 163, 175)
GRAY_300   = (209, 213, 219)
GRAY_200   = (229, 231, 235)
GRAY_100   = (243, 244, 246)
WHITE      = (255, 255, 255)
BRAND_50   = (238, 242, 255)
BRAND_100  = (224, 231, 255)
BRAND_200  = (199, 210, 254)
BRAND_500  = (99, 102, 241)
BRAND_600  = (79, 70, 229)
BRAND_700  = (67, 56, 202)


def load_font(name: str, size: int) -> ImageFont.FreeTypeFont:
    """Try Inter from the pitch-deck cache; else fall back to default."""
    candidates = [
        FONT_CACHE / f"{name}.ttf",
        FONT_CACHE / "Inter.ttf",
    ]
    for p in candidates:
        if p.exists():
            try:
                return ImageFont.truetype(str(p), size=size)
            except Exception:
                pass
    return ImageFont.load_default()


def vertical_gradient(w: int, h: int, top: tuple, bot: tuple) -> Image.Image:
    """Cheap vertical gradient via row interpolation."""
    base = Image.new("RGB", (1, h))
    for y in range(h):
        t = y / max(h - 1, 1)
        r = int(top[0] * (1 - t) + bot[0] * t)
        g = int(top[1] * (1 - t) + bot[1] * t)
        b = int(top[2] * (1 - t) + bot[2] * t)
        base.putpixel((0, y), (r, g, b))
    return base.resize((w, h))


def soft_blob(size: tuple, color: tuple, alpha: int) -> Image.Image:
    """A blurred filled ellipse RGBA blob."""
    w, h = size
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.ellipse((0, 0, w, h), fill=(*color, alpha))
    return img.filter(ImageFilter.GaussianBlur(radius=min(w, h) // 6))


def rounded_rect_mask(size: tuple, radius: int) -> Image.Image:
    """Greyscale mask for rounding any RGBA image."""
    w, h = size
    mask = Image.new("L", (w, h), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, w, h), radius=radius, fill=255)
    return mask


def draw_logo(canvas: Image.Image, x: int, y: int, size: int = 56):
    d = ImageDraw.Draw(canvas)
    radius = int(size * 0.22)
    d.rounded_rectangle((x, y, x + size, y + size), radius=radius, fill=BRAND_600)
    # 3 white stripes ("document" feel)
    stripe_w = int(size * 0.42)
    stripe_thickness = max(2, int(size * 0.075))
    inner_x = x + int(size * 0.28)
    base_y = y + int(size * 0.42)
    line_step = int(size * 0.16)
    for i, alpha in enumerate([255, 220, 180]):
        yy = base_y + i * line_step
        d.line(
            (inner_x, yy, inner_x + stripe_w, yy),
            fill=(255, 255, 255, alpha),
            width=stripe_thickness,
        )


def shadow_for(img: Image.Image, blur: int = 24, alpha: int = 120) -> Image.Image:
    """A blurred dark shadow the same shape as `img`'s alpha."""
    w, h = img.size
    sh = Image.new("RGBA", (w + 2 * blur, h + 2 * blur), (0, 0, 0, 0))
    src = img.split()[-1] if img.mode == "RGBA" else img.convert("L")
    shadow_layer = Image.new("RGBA", sh.size, (0, 0, 0, 0))
    shadow_layer.paste((0, 0, 0, alpha), (blur, blur), src)
    return shadow_layer.filter(ImageFilter.GaussianBlur(radius=blur))


def fit_image(path: Path, size: tuple) -> Image.Image | None:
    if not path.exists():
        return None
    im = Image.open(path).convert("RGB")
    return ImageOps.contain(im, size, method=Image.LANCZOS)


def browser_frame(image_path: Path, w: int, h: int, url: str) -> Image.Image:
    """A rounded window chrome around an image. RGBA."""
    chrome_h = 36
    radius = 18
    card = Image.new("RGBA", (w, h), WHITE + (255,))
    d = ImageDraw.Draw(card)
    # Outer border
    d.rounded_rectangle(
        (0, 0, w - 1, h - 1), radius=radius, outline=GRAY_200 + (255,), width=1
    )
    # Chrome bar
    d.rectangle((1, 1, w - 2, chrome_h), fill=GRAY_100 + (255,))
    # Round the top corners by masking chrome only at top
    chrome_mask = Image.new("L", (w, chrome_h + radius), 0)
    ImageDraw.Draw(chrome_mask).rounded_rectangle(
        (0, 0, w - 1, chrome_h + radius - 1), radius=radius, fill=255
    )
    # Bottom of chrome (flat line)
    d.line((1, chrome_h, w - 2, chrome_h), fill=GRAY_200 + (255,), width=1)
    # Traffic lights
    cy = chrome_h // 2
    for i, col in enumerate([(255, 95, 87), (254, 188, 46), (40, 200, 64)]):
        cx = 18 + i * 18
        d.ellipse((cx - 6, cy - 6, cx + 6, cy + 6), fill=col + (255,))
    # URL pill
    pill_w = min(w * 0.55, 520)
    pill_x = (w - pill_w) / 2
    pill_y = cy - 10
    d.rounded_rectangle(
        (pill_x, pill_y, pill_x + pill_w, pill_y + 20),
        radius=10, fill=WHITE + (255,), outline=GRAY_200 + (255,), width=1,
    )
    # URL text
    try:
        font_url = load_font("Inter", 12)
        bbox = d.textbbox((0, 0), url, font=font_url)
        tw = bbox[2] - bbox[0]
        d.text(
            (pill_x + (pill_w - tw) / 2, pill_y + 4),
            url, fill=GRAY_500 + (255,), font=font_url,
        )
    except Exception:
        pass
    # Inner image area
    inner = fit_image(image_path, (w - 4, h - chrome_h - 3))
    if inner is not None:
        # Crop to top portion of the editor (focuses on the invoice header)
        iw, ih = inner.size
        target_h = h - chrome_h - 3
        if ih > target_h:
            inner = inner.crop((0, 0, iw, target_h))
        card.paste(inner, (2, chrome_h + 1))
    # Round outer corners
    card.putalpha(rounded_rect_mask((w, h), radius))
    return card


def build():
    print("→ composing og-image")

    # 1. Background gradient
    bg = vertical_gradient(W, H, top=(245, 247, 255), bot=(238, 242, 255))
    canvas = bg.convert("RGBA")

    # 2. Soft brand blobs
    blob1 = soft_blob((780, 520), BRAND_200, alpha=170)
    blob2 = soft_blob((620, 480), BRAND_500, alpha=70)
    blob3 = soft_blob((520, 360), BRAND_100, alpha=200)
    canvas.alpha_composite(blob1, dest=(-180, -180))
    canvas.alpha_composite(blob2, dest=(W - 380, -140))
    canvas.alpha_composite(blob3, dest=(W - 420, H - 280))

    d = ImageDraw.Draw(canvas)

    # 3. Logo + wordmark — top-left
    draw_logo(canvas, 64, 60, size=56)
    f_word = load_font("Inter-Bold", 26)
    d.text((140, 73), "Invoice Generator", fill=INK + (255,), font=f_word)

    # 4. Eyebrow pill
    eyebrow = "FREE SAAS  ·  BUILT BY PRATYUSH"
    f_pill = load_font("Inter-SemiBold", 14)
    bbox = d.textbbox((0, 0), eyebrow, font=f_pill)
    pill_tw = bbox[2] - bbox[0]
    pill_w, pill_h = pill_tw + 28, 32
    pill_x, pill_y = 64, 188
    d.rounded_rectangle(
        (pill_x, pill_y, pill_x + pill_w, pill_y + pill_h),
        radius=16, fill=WHITE + (235,), outline=BRAND_200 + (255,), width=1,
    )
    d.text((pill_x + 14, pill_y + 7), eyebrow,
           fill=BRAND_700 + (255,), font=f_pill)

    # 5. Headline — two lines
    f_h1 = load_font("Inter-Bold", 56)
    headline_y = 252
    d.text((64, headline_y), "Professional invoices,",
           fill=INK + (255,), font=f_h1)
    d.text((64, headline_y + 68), "ready in minutes.",
           fill=INK + (255,), font=f_h1)

    # 6. Subhead
    f_sub = load_font("Inter", 22)
    d.text((64, 422),
           "Pick a template, fill your details, download a clean PDF.",
           fill=GRAY_500 + (255,), font=f_sub)

    # 7. Feature pills row
    f_chip = load_font("Inter-SemiBold", 14)
    chips = ["100% in your browser", "4 templates", "Multi-currency", "Cloud-saved"]
    cx = 64
    cy_ = 480
    for chip in chips:
        bb = d.textbbox((0, 0), chip, font=f_chip)
        tw = bb[2] - bb[0]
        cw, ch = tw + 28, 34
        d.rounded_rectangle(
            (cx, cy_, cx + cw, cy_ + ch),
            radius=17, fill=BRAND_50 + (255,),
            outline=BRAND_200 + (180,), width=1,
        )
        d.text((cx + 14, cy_ + 8), chip,
               fill=BRAND_700 + (255,), font=f_chip)
        cx += cw + 10

    # 8. Browser frame with editor preview, right side, tilted slightly
    frame_w, frame_h = 460, 310
    shot = SHOTS / "editor.png"
    if shot.exists():
        frame = browser_frame(shot, frame_w, frame_h,
                              "invoice-generator-phi-liart.vercel.app/editor")
        # Rotate slightly for energy
        rotated = frame.rotate(-2, resample=Image.BICUBIC, expand=True)
        # Drop shadow
        shadow = shadow_for(rotated, blur=28, alpha=110)
        rx = W - rotated.size[0] + 18
        ry = (H - rotated.size[1]) // 2
        canvas.alpha_composite(shadow, dest=(rx - 28, ry - 8))
        canvas.alpha_composite(rotated, dest=(rx, ry))
    else:
        print("  ⚠ editor.png not found — skipping screenshot")

    # 9. URL tag bottom-right
    f_url = load_font("Inter-SemiBold", 13)
    url_text = "invoice-generator-phi-liart.vercel.app"
    bb = d.textbbox((0, 0), url_text, font=f_url)
    tw = bb[2] - bb[0]
    ux = W - 64 - tw
    uy = H - 56
    d.text((ux, uy), url_text, fill=GRAY_400 + (255,), font=f_url)

    # 10. Top accent bar (matches pitch-deck pages)
    bar = Image.new("RGBA", (W, 6), BRAND_600 + (255,))
    canvas.alpha_composite(bar, dest=(0, 0))

    # Save (RGB — PNG-24 with transparent canvas under solid bg)
    final = canvas.convert("RGB")
    OUT.parent.mkdir(parents=True, exist_ok=True)
    final.save(OUT, "PNG", optimize=True)
    print(f"✓ wrote {OUT.relative_to(ROOT)} ({OUT.stat().st_size / 1024:,.0f} KB)")


if __name__ == "__main__":
    build()
