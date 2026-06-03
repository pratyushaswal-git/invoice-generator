"""
Builds the Invoice Generator pitch deck PDF.

Output: public/pitch/invoice-generator-pitch.pdf

Run:    python scripts/build-pitch-pdf.py     (or `npm run pitch`)
Deps:   pip install reportlab requests pillow qrcode[pil]

The PDF is a 10-page A4 portrait deck. First half: product brochure.
Second half: "want one like this?" pitch + contact.
All visual assets reused from public/shots/*.png.
Inter is loaded from Google Fonts and cached under .cache/fonts/ ; falls back
to Helvetica with a warning if the download fails.
"""

from __future__ import annotations

import io
import os
import sys
from pathlib import Path

from reportlab.lib.colors import HexColor, Color
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas as canvas_mod
from reportlab.lib.utils import ImageReader

ROOT = Path(__file__).resolve().parent.parent
SHOTS = ROOT / "public" / "shots"
OUT_DIR = ROOT / "public" / "pitch"
OUT_FILE = OUT_DIR / "invoice-generator-pitch.pdf"
FONT_CACHE = ROOT / ".cache" / "fonts"

# ── Brand palette (mirrors tailwind.config.js) ─────────────────────────
BRAND_50   = HexColor("#eef2ff")
BRAND_100  = HexColor("#e0e7ff")
BRAND_200  = HexColor("#c7d2fe")
BRAND_500  = HexColor("#6366f1")
BRAND_600  = HexColor("#4f46e5")
BRAND_700  = HexColor("#4338ca")
BRAND_950  = HexColor("#1e1b4b")
INK        = HexColor("#111827")
INK_SOFT   = HexColor("#374151")
GRAY_500   = HexColor("#6b7280")
GRAY_400   = HexColor("#9ca3af")
GRAY_300   = HexColor("#d1d5db")
GRAY_200   = HexColor("#e5e7eb")
GRAY_100   = HexColor("#f3f4f6")
GRAY_50    = HexColor("#f9fafb")
WHITE      = HexColor("#ffffff")
GOLD       = HexColor("#c9a84c")

# ── Geometry (A4 portrait, points) ─────────────────────────────────────
PAGE_W, PAGE_H = A4              # 595.27 × 841.89 pt
MARGIN_X = 48
MARGIN_Y = 56
TOP_BAR_H = 4
TOTAL_PAGES = 10

# ── Contact ────────────────────────────────────────────────────────────
EMAIL    = "pratyush.aswal@gmail.com"
PORTFOLIO = "https://pratyush-software-portfolio.vercel.app/"
LINKEDIN  = "https://www.linkedin.com/in/pratyush-aswal/"
TWITTER   = "https://x.com/PratyTech"

# ── Font loading ───────────────────────────────────────────────────────
# Inter TTFs from Google Fonts CDN (resolved from the css2 API).
FONT_FILES = {
    "Inter":          "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuLyfMZg.ttf",
    "Inter-SemiBold": "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuGKYMZg.ttf",
    "Inter-Bold":     "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuFuYMZg.ttf",
}

FONT_REG = "Inter"
FONT_SEMI = "Inter-SemiBold"
FONT_BOLD = "Inter-Bold"

def _download(url: str, dest: Path) -> bool:
    try:
        import requests
        r = requests.get(url, timeout=30)
        if r.status_code == 200 and len(r.content) > 1000:
            dest.write_bytes(r.content)
            return True
    except Exception as e:
        print(f"  font download failed: {e}")
    return False

def register_fonts() -> bool:
    """Try to register Inter. Fall back to Helvetica family if download fails."""
    global FONT_REG, FONT_SEMI, FONT_BOLD
    FONT_CACHE.mkdir(parents=True, exist_ok=True)
    ok_count = 0
    for name, url in FONT_FILES.items():
        ext = url.rsplit(".", 1)[-1]
        path = FONT_CACHE / f"{name}.{ext}"
        if not path.exists():
            print(f"  downloading {name}…")
            if not _download(url, path):
                continue
        try:
            pdfmetrics.registerFont(TTFont(name, str(path)))
            ok_count += 1
        except Exception as e:
            print(f"  could not register {name}: {e}")
    if ok_count == 3:
        return True
    print("  ⚠ Inter unavailable — falling back to Helvetica")
    FONT_REG, FONT_SEMI, FONT_BOLD = "Helvetica", "Helvetica-Bold", "Helvetica-Bold"
    return False

# ── Drawing helpers ────────────────────────────────────────────────────
def hex_with_alpha(hex_color: HexColor, alpha: float) -> Color:
    return Color(hex_color.red, hex_color.green, hex_color.blue, alpha=alpha)

def text(c, x, y, s, font=None, size=10, color=INK, align="left"):
    c.setFillColor(color)
    c.setFont(font or FONT_REG, size)
    if align == "center":
        c.drawCentredString(x, y, s)
    elif align == "right":
        c.drawRightString(x, y, s)
    else:
        c.drawString(x, y, s)

def wrap_text(c, x, y, s, font, size, color, max_w, leading=None):
    """Naive word-wrap returns final y (top of next line)."""
    leading = leading or (size * 1.4)
    c.setFillColor(color)
    c.setFont(font, size)
    words = s.split()
    line = ""
    cur_y = y
    for w in words:
        candidate = (line + " " + w).strip()
        if c.stringWidth(candidate, font, size) <= max_w:
            line = candidate
        else:
            c.drawString(x, cur_y, line)
            cur_y -= leading
            line = w
    if line:
        c.drawString(x, cur_y, line)
        cur_y -= leading
    return cur_y

def wrap_lines(c, s, font, size, max_w):
    """Return list of wrapped lines without drawing."""
    words = s.split()
    lines, line = [], ""
    for w in words:
        candidate = (line + " " + w).strip()
        if c.stringWidth(candidate, font, size) <= max_w:
            line = candidate
        else:
            if line: lines.append(line)
            line = w
    if line: lines.append(line)
    return lines

def rounded_rect(c, x, y, w, h, r, fill=None, stroke=None, sw=1):
    if fill is not None:
        c.setFillColor(fill)
    if stroke is not None:
        c.setStrokeColor(stroke)
        c.setLineWidth(sw)
    c.roundRect(x, y, w, h, r, stroke=int(stroke is not None), fill=int(fill is not None))

def pill(c, x, y, text_s, font=None, size=8, pad_x=8, pad_y=4,
         fill=BRAND_50, stroke=BRAND_200, fg=BRAND_700):
    """Draw a pill containing text, returns total width."""
    font = font or FONT_SEMI
    tw = c.stringWidth(text_s, font, size)
    w = tw + 2 * pad_x
    h = size + 2 * pad_y
    rounded_rect(c, x, y, w, h, h / 2, fill=fill, stroke=stroke, sw=0.6)
    text(c, x + pad_x, y + pad_y + 1, text_s, font=font, size=size, color=fg)
    return w

def logo_mark(c, x, y, size=22):
    """Brand logo: rounded indigo square with subtle gradient feel + lines."""
    rounded_rect(c, x, y, size, size, size * 0.22, fill=BRAND_600)
    # tiny stripes inside to suggest 'document'
    inner_x = x + size * 0.30
    line_w = size * 0.40
    base_y = y + size * 0.55
    c.setStrokeColor(WHITE)
    c.setLineWidth(size * 0.07)
    for i, alpha in enumerate([1.0, 0.85, 0.65]):
        c.setStrokeColor(Color(1, 1, 1, alpha=alpha))
        yy = base_y - i * size * 0.13
        c.line(inner_x, yy, inner_x + line_w, yy)

def image_fit(c, x, y, w, h, path: Path, radius=8):
    """Draw image fit inside (x,y,w,h) preserving aspect, with rounded clip."""
    if not path.exists():
        rounded_rect(c, x, y, w, h, radius, fill=GRAY_100, stroke=GRAY_200)
        text(c, x + w/2, y + h/2, f"missing: {path.name}",
             font=FONT_REG, size=8, color=GRAY_400, align="center")
        return
    img = ImageReader(str(path))
    iw, ih = img.getSize()
    scale = min(w / iw, h / ih)
    dw, dh = iw * scale, ih * scale
    dx = x + (w - dw) / 2
    dy = y + (h - dh) / 2
    c.saveState()
    p = c.beginPath()
    # rounded clip path
    p.moveTo(x + radius, y)
    p.lineTo(x + w - radius, y)
    p.arcTo(x + w - 2*radius, y, x + w, y + 2*radius, startAng=270, extent=90)
    p.lineTo(x + w, y + h - radius)
    p.arcTo(x + w - 2*radius, y + h - 2*radius, x + w, y + h, startAng=0, extent=90)
    p.lineTo(x + radius, y + h)
    p.arcTo(x, y + h - 2*radius, x + 2*radius, y + h, startAng=90, extent=90)
    p.lineTo(x, y + radius)
    p.arcTo(x, y, x + 2*radius, y + 2*radius, startAng=180, extent=90)
    p.close()
    c.clipPath(p, stroke=0, fill=0)
    c.drawImage(img, dx, dy, dw, dh, preserveAspectRatio=True, mask='auto')
    c.restoreState()

def browser_frame(c, x, y, w, h, image_path: Path, url: str):
    """A nice rounded window chrome with traffic lights + faux URL bar."""
    chrome_h = 28
    radius = 10
    # Outer shadow
    c.setFillColor(Color(0, 0, 0, alpha=0.08))
    c.roundRect(x + 3, y - 3, w, h, radius, stroke=0, fill=1)
    # Card
    rounded_rect(c, x, y, w, h, radius, fill=WHITE, stroke=GRAY_200, sw=0.7)
    # Chrome strip
    c.setFillColor(GRAY_50)
    c.rect(x + 0.7, y + h - chrome_h, w - 1.4, chrome_h - 0.7, fill=1, stroke=0)
    # Traffic lights
    cy = y + h - chrome_h / 2
    for i, col in enumerate([HexColor("#ff5f57"), HexColor("#febc2e"), HexColor("#28c840")]):
        c.setFillColor(col)
        c.circle(x + 14 + i * 14, cy, 4.5, stroke=0, fill=1)
    # URL pill
    url_w = min(w * 0.6, 320)
    url_x = x + (w - url_w) / 2
    url_y = cy - 7
    rounded_rect(c, url_x, url_y, url_w, 14, 7, fill=WHITE, stroke=GRAY_200, sw=0.6)
    text(c, url_x + url_w/2, url_y + 4, url, font=FONT_REG, size=7.5, color=GRAY_500, align="center")
    # Image area
    img_y = y + 1
    img_h = h - chrome_h - 1
    image_fit(c, x + 1, img_y, w - 2, img_h, image_path, radius=4)

def phone_frame(c, x, y, w, h, image_path: Path):
    """iPhone-style frame."""
    pad = 6
    radius = 22
    # body
    rounded_rect(c, x, y, w, h, radius, fill=HexColor("#0b0b0f"))
    # notch
    notch_w, notch_h = w * 0.40, 12
    notch_x = x + (w - notch_w) / 2
    notch_y = y + h - notch_h
    c.setFillColor(HexColor("#0b0b0f"))
    c.roundRect(notch_x, notch_y - 4, notch_w, notch_h + 4, 6, stroke=0, fill=1)
    # screen
    image_fit(c, x + pad, y + pad, w - 2 * pad, h - 2 * pad, image_path, radius=radius - 4)

# ── Page chrome (top bar, footer, page number) ─────────────────────────
def draw_chrome(c, page_num: int, dark: bool = False):
    # top accent
    c.setFillColor(BRAND_500 if dark else BRAND_600)
    c.rect(0, PAGE_H - TOP_BAR_H, PAGE_W, TOP_BAR_H, stroke=0, fill=1)
    # tiny wordmark, bottom-left
    logo_mark(c, MARGIN_X, 22, size=14)
    text(c, MARGIN_X + 20, 27, "Invoice Generator",
         font=FONT_SEMI, size=8.5, color=(WHITE if dark else INK))
    # page number, bottom-right
    text(c, PAGE_W - MARGIN_X, 27,
         f"{page_num:02d} / {TOTAL_PAGES:02d}",
         font=FONT_SEMI, size=8.5,
         color=(BRAND_200 if dark else GRAY_400), align="right")

# ── Page builders ──────────────────────────────────────────────────────
def page_cover(c):
    # Soft gradient background using overlapping circles
    c.saveState()
    c.setFillColor(hex_with_alpha(BRAND_50, 1.0))
    c.rect(0, 0, PAGE_W, PAGE_H, stroke=0, fill=1)
    for cx, cy, r, col, a in [
        (PAGE_W * 0.15, PAGE_H * 0.95, 280, BRAND_200, 0.55),
        (PAGE_W * 1.05, PAGE_H * 0.10, 320, BRAND_100, 0.55),
        (PAGE_W * 0.85, PAGE_H * 0.95, 200, BRAND_500, 0.18),
    ]:
        c.setFillColor(Color(col.red, col.green, col.blue, alpha=a))
        c.circle(cx, cy, r, stroke=0, fill=1)
    c.restoreState()

    cx = PAGE_W / 2

    # Logo + wordmark together, centered
    logo_size = 40
    wm = "Invoice Generator"
    wm_w = c.stringWidth(wm, FONT_BOLD, 20)
    gap = 12
    total = logo_size + gap + wm_w
    lx = cx - total / 2
    logo_mark(c, lx, PAGE_H - 175, size=logo_size)
    text(c, lx + logo_size + gap, PAGE_H - 162, wm,
         font=FONT_BOLD, size=20, color=INK)

    # Eyebrow pill
    eyebrow = "PITCH DECK · 2026"
    pw = c.stringWidth(eyebrow, FONT_SEMI, 9) + 22
    rounded_rect(c, cx - pw/2, PAGE_H - 220, pw, 22, 11,
                 fill=WHITE, stroke=BRAND_200, sw=0.7)
    text(c, cx, PAGE_H - 214, eyebrow,
         font=FONT_SEMI, size=9, color=BRAND_700, align="center")

    # Hero headline
    text(c, cx, PAGE_H - 280, "Professional invoices,",
         font=FONT_BOLD, size=32, color=INK, align="center")
    text(c, cx, PAGE_H - 314, "ready in minutes.",
         font=FONT_BOLD, size=32, color=INK, align="center")

    # Subhead — centered, two-line wrap budget
    sub = ("A live, browser-based SaaS — and a case study by Pratyush Aswal "
           "for the kind of polished web products I build for clients.")
    sub_max_w = PAGE_W - 2 * (MARGIN_X + 80)
    sub_lines = wrap_lines(c, sub, FONT_REG, 12, sub_max_w)
    sy = PAGE_H - 350
    for i, ln in enumerate(sub_lines):
        text(c, cx, sy - i * 18, ln, font=FONT_REG, size=12, color=GRAY_500, align="center")

    # Editor preview shot
    bw = PAGE_W - 2 * (MARGIN_X + 30)
    bh = 235
    bx = MARGIN_X + 30
    by = 175
    browser_frame(c, bx, by, bw, bh,
                  SHOTS / "editor.png", "invoice-generator-phi-liart.vercel.app/editor")

    # Contact strip at bottom — short labels + short display values
    contact_y = 105
    parts = [
        ("EMAIL", EMAIL),
        ("WEB",   "pratyush-software-portfolio.vercel.app"),
        ("IN",    "linkedin.com/in/pratyush-aswal"),
        ("X",     "@PratyTech"),
    ]
    seg_w = (PAGE_W - 2 * MARGIN_X) / len(parts)
    for i, (label, val) in enumerate(parts):
        sx = MARGIN_X + i * seg_w + 8
        text(c, sx, contact_y + 12, label,
             font=FONT_SEMI, size=7, color=BRAND_600)
        # Truncate to fit segment width minus padding
        max_w = seg_w - 24
        font_size = 8
        if c.stringWidth(val, FONT_REG, font_size) > max_w:
            # progressively shrink
            while font_size > 6.5 and c.stringWidth(val, FONT_REG, font_size) > max_w:
                font_size -= 0.5
        text(c, sx, contact_y, val,
             font=FONT_REG, size=font_size, color=INK_SOFT)
    # divider
    c.setStrokeColor(GRAY_200)
    c.setLineWidth(0.6)
    c.line(MARGIN_X, contact_y + 30, PAGE_W - MARGIN_X, contact_y + 30)

# ── Reusable section header ─────────────────────────────────────────────
def section_header(c, eyebrow: str, title: str, subtitle: str | None = None,
                   title_size: float = 22):
    """Returns the y-coordinate just below the rendered header."""
    y = PAGE_H - 90
    text(c, MARGIN_X, y, eyebrow.upper(),
         font=FONT_SEMI, size=9, color=BRAND_600)
    max_w = PAGE_W - 2 * MARGIN_X
    title_lines = wrap_lines(c, title, FONT_BOLD, title_size, max_w)
    ty = y - 24
    for ln in title_lines:
        text(c, MARGIN_X, ty, ln, font=FONT_BOLD, size=title_size, color=INK)
        ty -= title_size * 1.1
    cur_y = ty + title_size * 0.4  # tighter spacing
    if subtitle:
        cur_y -= 14
        cur_y = wrap_text(c, MARGIN_X, cur_y, subtitle, FONT_REG, 12, GRAY_500,
                          max_w, leading=18)
    return cur_y

def feature_card(c, x, y, w, h, title, body, accent_letter="•"):
    rounded_rect(c, x, y, w, h, 12, fill=WHITE, stroke=GRAY_200, sw=0.6)
    # icon square
    rounded_rect(c, x + 16, y + h - 44, 28, 28, 7, fill=BRAND_50)
    text(c, x + 16 + 14, y + h - 44 + 9, accent_letter,
         font=FONT_BOLD, size=14, color=BRAND_600, align="center")
    # title with wrapping (up to 2 lines)
    title_w = w - 32
    title_lines = wrap_lines(c, title, FONT_SEMI, 11, title_w)[:2]
    ty = y + h - 68
    for ln in title_lines:
        text(c, x + 16, ty, ln, font=FONT_SEMI, size=11, color=INK)
        ty -= 14
    wrap_text(c, x + 16, ty - 2, body, FONT_REG, 9, GRAY_500, w - 32, leading=13)

# ── Pages 2–10 ──────────────────────────────────────────────────────────
def page_problem_solution(c):
    section_header(c, "The problem",
                   "Sending professional invoices shouldn't be a project.",
                   "Most small businesses are juggling Word templates, spreadsheet maths, and "
                   "PDF exporters that still leave a watermark behind. We replaced all three.")
    # Two columns
    col_w = (PAGE_W - 2 * MARGIN_X - 24) / 2
    col_x_l = MARGIN_X
    col_x_r = MARGIN_X + col_w + 24
    col_top = PAGE_H - 220

    # Problem column
    text(c, col_x_l, col_top, "What's broken today", font=FONT_SEMI, size=11, color=INK)
    problems = [
        ("Word templates", "Fragile layouts that shift on every edit, with no way to enforce a brand standard."),
        ("Spreadsheet maths", "Manual subtotals, manual tax rows, copy-paste mistakes that go out to clients."),
        ("PDF exporters", "Watermarks, sign-up walls, blurry text, and a paywall for the actual download."),
    ]
    y = col_top - 24
    for h, b in problems:
        c.setFillColor(BRAND_600); c.circle(col_x_l + 4, y + 5, 3, fill=1, stroke=0)
        text(c, col_x_l + 14, y, h, font=FONT_SEMI, size=10, color=INK)
        y = wrap_text(c, col_x_l + 14, y - 14, b, FONT_REG, 9.5, GRAY_500, col_w - 14, leading=14)
        y -= 8

    # Solution column
    text(c, col_x_r, col_top, "What we built instead", font=FONT_SEMI, size=11, color=INK)
    sols = [
        ("A real two-pane editor", "Form on the left, finished invoice on the right — every keystroke is live."),
        ("Math that adds itself", "Line items, percentage taxes, fixed charges, multi-currency — all calculated."),
        ("Browser-native PDF export", "A pixel-perfect A4 PDF with selectable text, in one click, no watermark."),
    ]
    y = col_top - 24
    for h, b in sols:
        c.setFillColor(BRAND_600); c.circle(col_x_r + 4, y + 5, 3, fill=1, stroke=0)
        text(c, col_x_r + 14, y, h, font=FONT_SEMI, size=10, color=INK)
        y = wrap_text(c, col_x_r + 14, y - 14, b, FONT_REG, 9.5, GRAY_500, col_w - 14, leading=14)
        y -= 8

    # Small editor shot under both columns
    bw = PAGE_W - 2 * MARGIN_X
    bh = 230
    browser_frame(c, MARGIN_X, 110, bw, bh, SHOTS / "editor.png", "invoice-generator-phi-liart.vercel.app/editor")

def page_editor_tour(c):
    section_header(c, "Product tour · 01",
                   "A live editor that feels like a design tool.",
                   "Two panes, one source of truth. The right side updates the moment you type — "
                   "what your client sees is exactly what's on screen now.")
    bw = PAGE_W - 2 * MARGIN_X
    bh = 360
    browser_frame(c, MARGIN_X, 240, bw, bh, SHOTS / "editor.png", "invoice-generator-phi-liart.vercel.app/editor")

    # feature pills strip
    pills = ["100% in your browser", "4 designer templates", "Multi-currency",
             "Instant PDF", "Cloud-saved"]
    px = MARGIN_X
    py = 200
    for label in pills:
        w = pill(c, px, py, label, size=8.5, pad_x=10, pad_y=5)
        px += w + 8

    # 3 short feature notes
    notes = [
        ("Live preview", "Every change is rendered instantly — no save button, no refresh."),
        ("Field visibility", "Toggle off the fields you don't need (PO, GST, due date) per invoice."),
        ("Tax & charge rows", "Add percentage or fixed-amount rows; subtotal and total update live."),
    ]
    col_w = (PAGE_W - 2 * MARGIN_X - 24) / 3
    for i, (h, b) in enumerate(notes):
        x = MARGIN_X + i * (col_w + 12)
        text(c, x, 160, h, font=FONT_SEMI, size=10.5, color=INK)
        wrap_text(c, x, 142, b, FONT_REG, 9, GRAY_500, col_w, leading=13)

def page_features(c):
    section_header(c, "Feature deep-dive",
                   "Six things every invoice tool should get right.",
                   "All built in. No upsells, no \"Pro\" lock-out, no setup wizard.")
    features = [
        ("A", "Four professional templates",
         "Clean, Fresh, Dark, Premium — each print-tuned and switchable in one click without losing data."),
        ("B", "Totals that add themselves",
         "Line items multiply automatically; percentage or fixed tax & charge rows update the total live."),
        ("C", "Show or hide any field",
         "Don't need a PO, GST, or due date this time? Toggle it off — each invoice shows only what's relevant."),
        ("D", "Logo, GST & multi-currency",
         "Upload your logo, add tax IDs, and bill in ₹, $, €, £, ¥, AED, or SGD — formatted correctly per region."),
        ("E", "One-click PDF export",
         "Browser-native print engine for a pixel-perfect A4 PDF with crisp, selectable text — no watermark."),
        ("F", "Your data, kept private",
         "Sign in with email or Google; your invoices are saved to your own private space and never shared."),
    ]
    cols, gap = 3, 14
    col_w = (PAGE_W - 2 * MARGIN_X - (cols - 1) * gap) / cols
    row_h = 145
    y_top = PAGE_H - 230
    for i, (letter, title, body) in enumerate(features):
        r, col = divmod(i, cols)
        x = MARGIN_X + col * (col_w + gap)
        y = y_top - r * (row_h + gap) - row_h
        feature_card(c, x, y, col_w, row_h, title, body, accent_letter=letter)

def page_templates(c):
    section_header(c, "Templates",
                   "Four looks. Same data. One click to switch.",
                   "Every template is tuned to print perfectly on A4 — no margin surprises, "
                   "no missing fonts when the file leaves your browser.")
    items = [
        ("template-minimal.png", "Clean",   "Pure white, text-first, zero decoration."),
        ("template-fresh.png",   "Fresh",   "Light, modern, with a soft teal accent."),
        ("template-dark.png",    "Dark",    "High-contrast, bold, designer-grade."),
        ("template-premium.png", "Premium", "Navy & gold — editorial and executive."),
    ]
    cols, gap = 2, 18
    grid_w = PAGE_W - 2 * MARGIN_X
    cell_w = (grid_w - gap) / 2
    cell_h = 250
    y_top = PAGE_H - 220
    for i, (file, name, desc) in enumerate(items):
        r, col = divmod(i, cols)
        x = MARGIN_X + col * (cell_w + gap)
        y = y_top - r * (cell_h + gap) - cell_h
        rounded_rect(c, x, y, cell_w, cell_h, 12, fill=WHITE, stroke=GRAY_200, sw=0.6)
        # image
        image_fit(c, x + 12, y + 56, cell_w - 24, cell_h - 70, SHOTS / file, radius=6)
        # caption
        text(c, x + 16, y + 30, name, font=FONT_SEMI, size=12, color=INK)
        text(c, x + 16, y + 16, desc, font=FONT_REG, size=9, color=GRAY_500)

def page_cloud_mobile(c):
    section_header(c, "Cloud & mobile",
                   "Save once, open anywhere.",
                   "Real authentication, real persistence, fully responsive. The editor and "
                   "dashboard work on a phone the moment a job wraps up.")
    # Layout: dashboard browser on left, 2 phones on right
    content_top = PAGE_H - 220
    ph_h = 360
    left_w = (PAGE_W - 2 * MARGIN_X) * 0.56 - 12
    left_h = 250
    left_y = content_top - left_h
    browser_frame(c, MARGIN_X, left_y, left_w, left_h, SHOTS / "dashboard.png",
                  "invoice-generator-phi-liart.vercel.app/dashboard")

    # bullets under image
    bullets = [
        "Email & Google sign-in via Firebase",
        "Table and card dashboard views",
        "Profile auto-fills new invoices",
        "Owner-only access via Firestore rules",
    ]
    by = left_y - 20
    for b in bullets:
        c.setFillColor(BRAND_600); c.circle(MARGIN_X + 4, by + 4, 2.4, fill=1, stroke=0)
        text(c, MARGIN_X + 14, by, b, font=FONT_REG, size=10, color=INK_SOFT)
        by -= 18

    # Right: two phone frames
    right_x = MARGIN_X + left_w + 24
    right_w = PAGE_W - MARGIN_X - right_x
    ph_w = (right_w - 14) / 2
    ph_y = content_top - ph_h
    phone_frame(c, right_x,                ph_y, ph_w, ph_h, SHOTS / "mobile-editor.png")
    phone_frame(c, right_x + ph_w + 14,    ph_y, ph_w, ph_h, SHOTS / "mobile-dashboard.png")
    text(c, right_x + ph_w/2,             ph_y - 14, "Editor",    font=FONT_SEMI, size=8.5, color=GRAY_500, align="center")
    text(c, right_x + ph_w + 14 + ph_w/2, ph_y - 14, "Dashboard", font=FONT_SEMI, size=8.5, color=GRAY_500, align="center")

def page_how_who(c):
    section_header(c, "How it works · Who it's for",
                   "From blank page to billed in three steps.",
                   None)
    steps = [
        ("01", "Pick a template", "Choose from four designs built for different brand personalities."),
        ("02", "Fill in your details", "Add your business, client, line items, taxes — watch it render live."),
        ("03", "Download the PDF", "Hit Download, choose \"Save as PDF\", and send a polished invoice."),
    ]
    col_w = (PAGE_W - 2 * MARGIN_X - 24) / 3
    y = PAGE_H - 240
    for i, (n, t, b) in enumerate(steps):
        x = MARGIN_X + i * (col_w + 12)
        text(c, x, y, n, font=FONT_BOLD, size=11, color=BRAND_600)
        text(c, x, y - 22, t, font=FONT_SEMI, size=12, color=INK)
        wrap_text(c, x, y - 40, b, FONT_REG, 10, GRAY_500, col_w, leading=14)

    # Divider
    c.setStrokeColor(GRAY_200); c.setLineWidth(0.6)
    c.line(MARGIN_X, PAGE_H - 360, PAGE_W - MARGIN_X, PAGE_H - 360)

    # Who it's for
    text(c, MARGIN_X, PAGE_H - 390, "WHO IT'S FOR",
         font=FONT_SEMI, size=9, color=BRAND_600)
    text(c, MARGIN_X, PAGE_H - 414, "Made for anyone who sends invoices.",
         font=FONT_BOLD, size=20, color=INK)
    audience = [
        ("Freelancers",
         "Bill clients in minutes with a document that looks as polished as your work — no spreadsheets, no Word templates."),
        ("Agencies & studios",
         "Consistent, on-brand invoices for every client and project, saved in one place your whole team can reach."),
        ("Small businesses",
         "GST-ready invoices with logo, tax numbers, and bank details — professional billing without software costs."),
    ]
    y = PAGE_H - 460
    card_h = 100
    for i, (t, b) in enumerate(audience):
        x = MARGIN_X + i * (col_w + 12)
        rounded_rect(c, x, y - card_h, col_w, card_h, 10, fill=GRAY_50, stroke=GRAY_200, sw=0.5)
        text(c, x + 14, y - 22, t, font=FONT_SEMI, size=11, color=INK)
        wrap_text(c, x + 14, y - 40, b, FONT_REG, 9, GRAY_500, col_w - 28, leading=13)

def page_pitch_divider(c):
    # Dark hero page
    c.setFillColor(BRAND_950)
    c.rect(0, TOP_BAR_H, PAGE_W, PAGE_H - TOP_BAR_H, fill=1, stroke=0)
    # glow
    for cx, cy, r, col, a in [
        (PAGE_W * 0.20, PAGE_H * 0.85, 280, BRAND_500, 0.30),
        (PAGE_W * 0.90, PAGE_H * 0.30, 260, BRAND_700, 0.40),
    ]:
        c.setFillColor(Color(col.red, col.green, col.blue, alpha=a))
        c.circle(cx, cy, r, stroke=0, fill=1)

    # Eyebrow
    text(c, MARGIN_X, PAGE_H - 130, "PART TWO · THE PITCH",
         font=FONT_SEMI, size=10, color=BRAND_200)

    # Big headline
    text(c, MARGIN_X, PAGE_H - 200, "Want one like this",
         font=FONT_BOLD, size=42, color=WHITE)
    text(c, MARGIN_X, PAGE_H - 248, "for your business?",
         font=FONT_BOLD, size=42, color=WHITE)

    wrap_text(c, MARGIN_X, PAGE_H - 290,
              "This is a real, live, deployed product — built end-to-end by one developer "
              "in days, not months. The same toolkit is available for your idea: a custom "
              "SaaS, an internal tool, a polished marketing site that actually converts.",
              FONT_REG, 12, BRAND_100, PAGE_W - 2 * MARGIN_X - 200, leading=18)

    # Tech stack chips
    stack = ["Preact", "Vite", "Tailwind", "Firebase Auth", "Firestore", "Vercel", "Puppeteer"]
    px = MARGIN_X
    py = PAGE_H - 430
    text(c, MARGIN_X, py + 28, "BUILT WITH",
         font=FONT_SEMI, size=8, color=BRAND_200)
    for s in stack:
        w = pill(c, px, py, s, size=8.5, pad_x=10, pad_y=5,
                 fill=hex_with_alpha(BRAND_500, 0.15),
                 stroke=hex_with_alpha(BRAND_200, 0.4), fg=WHITE)
        px += w + 8
        if px > PAGE_W - MARGIN_X - 90:
            px = MARGIN_X
            py -= 28

    # Stats row
    stats = [
        ("1", "dev"),
        ("~30KB", "JS gzipped"),
        ("100%", "client-side"),
        ("0", "ops to run"),
    ]
    sy = 180
    seg = (PAGE_W - 2 * MARGIN_X) / len(stats)
    for i, (num, label) in enumerate(stats):
        sx = MARGIN_X + i * seg + seg/2
        text(c, sx, sy + 22, num, font=FONT_BOLD, size=26, color=GOLD, align="center")
        text(c, sx, sy, label.upper(), font=FONT_SEMI, size=8, color=BRAND_200, align="center")

    # divider
    c.setStrokeColor(hex_with_alpha(BRAND_200, 0.3))
    c.setLineWidth(0.6)
    c.line(MARGIN_X, 140, PAGE_W - MARGIN_X, 140)

    text(c, PAGE_W / 2, 110,
         "Built by Pratyush Aswal · " + EMAIL,
         font=FONT_REG, size=10, color=BRAND_100, align="center")

def page_what_you_get(c):
    section_header(c, "Working together",
                   "What you get when we build something.",
                   "Not just code — a product. A real design system, real auth, real deploy, "
                   "real handover. Engineered for the day one ships, not just the demo.")
    benefits = [
        ("01", "Custom UI on a tight design system",
         "Every component shares tokens — colors, type, spacing, shadows. Consistent across every screen."),
        ("02", "Real auth + database, not a static page",
         "Firebase / Supabase / your stack. Owner-only data rules. Email, Google, or magic-link sign-in."),
        ("03", "Deployed with CI on every push",
         "Vercel / Fly / your cloud. Each git push lands in production behind a preview URL — no manual deploys."),
        ("04", "You own the code and the brand",
         "Repo handed over. Domain in your name. Brand assets, copy, screenshots — yours from day one."),
    ]
    col_w = (PAGE_W - 2 * MARGIN_X - 18) / 2
    y_top = PAGE_H - 230
    row_h = 130
    for i, (n, t, b) in enumerate(benefits):
        r, col = divmod(i, 2)
        x = MARGIN_X + col * (col_w + 18)
        y = y_top - r * (row_h + 16) - row_h
        rounded_rect(c, x, y, col_w, row_h, 12, fill=WHITE, stroke=GRAY_200, sw=0.6)
        # number badge top-left
        text(c, x + 16, y + row_h - 22, n, font=FONT_BOLD, size=10, color=BRAND_600)
        # title wraps below number
        title_w = col_w - 32
        title_lines = wrap_lines(c, t, FONT_SEMI, 11.5, title_w)[:2]
        ty = y + row_h - 42
        for ln in title_lines:
            text(c, x + 16, ty, ln, font=FONT_SEMI, size=11.5, color=INK)
            ty -= 15
        wrap_text(c, x + 16, ty - 2, b, FONT_REG, 9.5, GRAY_500, col_w - 32, leading=14)

    # Process flow at the bottom
    flow_y = 170
    text(c, MARGIN_X, flow_y + 32, "PROCESS",
         font=FONT_SEMI, size=9, color=BRAND_600)
    steps = ["Discovery", "Design", "Build", "Ship", "Support"]
    seg = (PAGE_W - 2 * MARGIN_X) / len(steps)
    for i, s in enumerate(steps):
        sx = MARGIN_X + i * seg + seg / 2
        # circle
        c.setFillColor(BRAND_50); c.setStrokeColor(BRAND_200); c.setLineWidth(0.8)
        c.circle(sx, flow_y, 12, fill=1, stroke=1)
        text(c, sx, flow_y - 3, str(i + 1),
             font=FONT_BOLD, size=10, color=BRAND_700, align="center")
        text(c, sx, flow_y - 26, s,
             font=FONT_SEMI, size=9.5, color=INK, align="center")
        if i < len(steps) - 1:
            c.setStrokeColor(GRAY_300); c.setLineWidth(1.2)
            c.line(sx + 14, flow_y, sx + seg - 14, flow_y)

def page_contact(c):
    # Light/dark gradient bg
    c.saveState()
    c.setFillColor(BRAND_50)
    c.rect(0, 0, PAGE_W, PAGE_H, stroke=0, fill=1)
    for cx, cy, r, col, a in [
        (PAGE_W * 0.10, PAGE_H * 0.95, 320, BRAND_200, 0.55),
        (PAGE_W * 1.05, PAGE_H * 0.10, 320, BRAND_100, 0.55),
    ]:
        c.setFillColor(Color(col.red, col.green, col.blue, alpha=a))
        c.circle(cx, cy, r, stroke=0, fill=1)
    c.restoreState()

    # Eyebrow
    text(c, PAGE_W / 2, PAGE_H - 150, "LET'S TALK",
         font=FONT_SEMI, size=11, color=BRAND_600, align="center")
    # Headline
    text(c, PAGE_W / 2, PAGE_H - 200,
         "Have an idea? Let's build it.",
         font=FONT_BOLD, size=34, color=INK, align="center")
    wrap_text(c, MARGIN_X + 60, PAGE_H - 250,
              "Tell me what you're trying to ship. I'll come back with a plan, a timeline, "
              "and what it'll take to get the first usable version into your hands.",
              FONT_REG, 12.5, GRAY_500, PAGE_W - 2 * (MARGIN_X + 60), leading=20)

    # Contact cards (2x2) — vertical layout, label on top
    contacts = [
        ("EMAIL",     EMAIL,                                    "Project enquiries and intros",      "mailto:" + EMAIL),
        ("PORTFOLIO", "pratyush-software-portfolio.vercel.app", "Past work and live demos",          PORTFOLIO),
        ("LINKEDIN",  "linkedin.com/in/pratyush-aswal",         "Connect or send a message",         LINKEDIN),
        ("X",         "x.com/PratyTech",                        "DMs open for project enquiries",    TWITTER),
    ]
    cw = (PAGE_W - 2 * MARGIN_X - 24) / 2
    ch = 100
    y_top = PAGE_H - 340
    for i, (label, primary, sub, link) in enumerate(contacts):
        r, col = divmod(i, 2)
        x = MARGIN_X + col * (cw + 24)
        y = y_top - r * (ch + 16) - ch
        rounded_rect(c, x, y, cw, ch, 12, fill=WHITE, stroke=GRAY_200, sw=0.6)
        # tiny label pill, top-left
        lp_w = c.stringWidth(label, FONT_SEMI, 7.5) + 16
        rounded_rect(c, x + 16, y + ch - 26, lp_w, 16, 8, fill=BRAND_50)
        text(c, x + 16 + lp_w/2, y + ch - 21, label,
             font=FONT_SEMI, size=7.5, color=BRAND_700, align="center")
        # primary (the link) — progressively shrink to fit
        primary_w = cw - 32
        primary_size = 13.5
        while primary_size > 9 and c.stringWidth(primary, FONT_SEMI, primary_size) > primary_w:
            primary_size -= 0.5
        text(c, x + 16, y + ch - 48, primary,
             font=FONT_SEMI, size=primary_size, color=INK)
        # subtext
        text(c, x + 16, y + 22, sub, font=FONT_REG, size=9.5, color=GRAY_500)
        # entire card is a link
        c.linkURL(link, (x, y, x + cw, y + ch), relative=0, thickness=0)

    # QR code for portfolio (optional)
    try:
        import qrcode
        from reportlab.lib.utils import ImageReader as _IR
        qr = qrcode.QRCode(box_size=8, border=2)
        qr.add_data(PORTFOLIO)
        qr.make(fit=True)
        img = qr.make_image(fill_color="#1e1b4b", back_color="white")
        buf = io.BytesIO()
        img.save(buf, format="PNG")
        buf.seek(0)
        qr_size = 96
        qx = PAGE_W / 2 - qr_size / 2
        qy = 130
        rounded_rect(c, qx - 10, qy - 10, qr_size + 20, qr_size + 30, 10,
                     fill=WHITE, stroke=GRAY_200, sw=0.6)
        c.drawImage(_IR(buf), qx, qy, qr_size, qr_size, mask='auto')
        text(c, PAGE_W / 2, qy - 4, "Scan for portfolio",
             font=FONT_SEMI, size=8, color=GRAY_500, align="center")
    except Exception as e:
        print(f"  qr code skipped: {e}")

    # Footer
    text(c, PAGE_W / 2, 70,
         "© 2026 Pratyush Aswal · Invoice Generator pitch deck",
         font=FONT_REG, size=8.5, color=GRAY_400, align="center")

# ── Custom canvas: chrome + page numbering ─────────────────────────────
class NumberedCanvas(canvas_mod.Canvas):
    pass  # we draw chrome per-page inside build() instead

# ── Build ──────────────────────────────────────────────────────────────
def build():
    print("→ registering fonts")
    register_fonts()

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    print(f"→ writing {OUT_FILE.relative_to(ROOT)}")

    c = canvas_mod.Canvas(str(OUT_FILE), pagesize=A4)
    c.setTitle("Invoice Generator — Pitch deck")
    c.setAuthor("Pratyush Aswal")
    c.setSubject("Product brochure & development pitch")
    c.setKeywords("invoice, generator, SaaS, portfolio, Pratyush Aswal, pitch")

    pages = [
        ("Cover",          page_cover),
        ("Problem",        page_problem_solution),
        ("Editor tour",    page_editor_tour),
        ("Features",       page_features),
        ("Templates",      page_templates),
        ("Cloud + mobile", page_cloud_mobile),
        ("How / Who",      page_how_who),
        ("Pitch divider",  page_pitch_divider),
        ("What you get",   page_what_you_get),
        ("Contact",        page_contact),
    ]
    DARK_PAGES = {"Pitch divider"}
    for i, (name, fn) in enumerate(pages, start=1):
        print(f"   {i:02d}  {name}")
        fn(c)
        draw_chrome(c, i, dark=(name in DARK_PAGES))
        c.showPage()

    c.save()
    size_kb = OUT_FILE.stat().st_size / 1024
    print(f"✓ wrote {OUT_FILE.relative_to(ROOT)}  ({size_kb:,.0f} KB)")

if __name__ == "__main__":
    try:
        build()
    except Exception as e:
        print(f"build failed: {e}")
        raise
