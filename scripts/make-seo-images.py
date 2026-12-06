"""
Generate search/social images for the home page and each keyword landing page.

Google shows a thumbnail next to a result when the page has a large,
relevant image on the page itself, the page allows `max-image-preview:large`,
and structured data lists that image in 1:1, 4:3 and 16:9 (>= 1200 px wide).
Output (public/images/seo/):
    <slug>-16x9.jpg  1600x900   <slug>-4x3.jpg  1600x1200
    <slug>-1x1.jpg   1200x1200  <slug>-og.jpg   1200x630 (social cards)

Run:  python scripts/make-seo-images.py   (re-run after changing photos/text)
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
PUB = ROOT / 'public'
OUT = PUB / 'images' / 'seo'
FONTS = Path('C:/Windows/Fonts')
BOLD = FONTS / 'segoeuib.ttf'
SEMI = FONTS / 'seguisb.ttf'

EMERALD_DEEP = (6, 42, 28)
GOLD = (232, 201, 143)
WHITE = (255, 255, 255)

RES = PUB / 'images' / 'results'
PAGES = {
    'home': dict(
        photo='images/campus-life.webp',
        title="India's Best Residential Program for JEE & NEET",
        sub='Aligarh · Residential unit of Gravity Classes',
        proof=[(RES / 'jee-adv-air-3.webp', 'AIR 3 JEE Adv.'), (RES / 'neet-715-1.webp', '715/720 NEET'),
               (RES / 'topper-adnan-raza.webp', '99.67 %ile')],
    ),
    'best-neet-coaching-in-aligarh': dict(
        photo='images/prog-jee-neet.webp',
        title='Best NEET Coaching in Aligarh',
        sub='715/720 in NEET · 19 AIIMS selections (2025) · Hostel',
        proof=[(RES / 'neet-715-1.webp', '715/720'), (RES / 'neet-711-2.webp', '711/720'), (RES / 'neet-710-3.webp', '710/720')],
    ),
    'best-jee-coaching-in-aligarh': dict(
        photo='images/prog-target.webp',
        title='Best JEE Coaching in Aligarh',
        sub='JEE Advanced AIR 3, 7 & 40 · 99.67 %ile JEE Main 2026',
        proof=[(RES / 'jee-adv-air-3.webp', 'AIR 3'), (RES / 'jee-adv-air-7.webp', 'AIR 7'), (RES / 'jee-adv-air-40.webp', 'AIR 40')],
    ),
    'best-residential-program-for-jee-neet-in-india': dict(
        photo='images/campus-life.webp',
        title="India's Best Residential Program for JEE & NEET",
        sub='Coaching · Schooling · Hostels · Taleem & Tarbiyah',
        proof=[(RES / 'jee-adv-air-3.webp', 'AIR 3 JEE Adv.'), (RES / 'neet-715-1.webp', '715/720 NEET'),
               (RES / 'topper-adnan-raza.webp', '99.67 %ile')],
    ),
    'jee-neet-coaching-with-hostel-in-aligarh': dict(
        photo='images/girls-study.webp',
        title='JEE & NEET Coaching with Hostel in Aligarh',
        sub="Separate boys' & girls' hostels · Zero-mobile campus",
        proof=[(RES / 'jee-adv-air-7.webp', 'AIR 7 JEE Adv.'), (RES / 'neet-711-2.webp', '711/720 NEET')],
    ),
    'islamic-residential-school-jee-neet': dict(
        photo='images/study-pair.webp',
        title='Islamic Residential School with JEE & NEET Coaching',
        sub='Salah-integrated timetable · Taleem & Tarbiyah',
        proof=[(RES / 'jee-adv-air-40.webp', 'AIR 40 JEE Adv.'), (RES / 'neet-710-3.webp', '710/720 NEET')],
    ),
}

SIZES = {'16x9': (1600, 900), '4x3': (1600, 1200), '1x1': (1200, 1200), 'og': (1200, 630)}


def cover(img: Image.Image, w: int, h: int) -> Image.Image:
    """Scale + centre-crop to fill w x h."""
    s = max(w / img.width, h / img.height)
    img = img.resize((round(img.width * s), round(img.height * s)), Image.LANCZOS)
    l, t = (img.width - w) // 2, (img.height - h) // 3  # bias crop upward (faces)
    return img.crop((l, t, l + w, t + h))


def gradient(w: int, h: int) -> Image.Image:
    """Dark band at the top (brand legibility), clear middle, deep emerald bottom."""
    g = Image.new('L', (1, h))
    for y in range(h):
        t = y / h
        bottom = max(0.0, (t - 0.25) / 0.75) ** 1.15 * 235
        top = max(0.0, 1 - t / 0.28) ** 1.4 * 190
        g.putpixel((0, y), int(max(bottom, top)))
    alpha = g.resize((w, h))
    layer = Image.new('RGBA', (w, h), EMERALD_DEEP + (0,))
    layer.putalpha(alpha)
    return layer


def wrap(draw, text, font, max_w):
    words, lines, cur = text.split(), [], ''
    for word in words:
        trial = f'{cur} {word}'.strip()
        if draw.textlength(trial, font=font) <= max_w or not cur:
            cur = trial
        else:
            lines.append(cur)
            cur = word
    lines.append(cur)
    return lines


def circle(photo: Path, d: int) -> Image.Image:
    im = cover(Image.open(photo).convert('RGB'), d, d)
    mask = Image.new('L', (d * 4, d * 4), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, d * 4 - 1, d * 4 - 1), fill=255)
    out = Image.new('RGBA', (d, d))
    out.paste(im, (0, 0), mask.resize((d, d), Image.LANCZOS))
    return out


def compose(cfg: dict, w: int, h: int) -> Image.Image:
    base = cover(Image.open(PUB / cfg['photo']).convert('RGB'), w, h).convert('RGBA')
    base = Image.alpha_composite(base, gradient(w, h))
    d = ImageDraw.Draw(base)
    unit = min(w, h * 1.6) / 100  # layout unit
    pad = round(unit * 5)

    # Brand lock-up, top-left
    logo_d = round(unit * 9)
    logo = Image.open(PUB / 'icons' / 'icon-512.png').convert('RGBA').resize((logo_d, logo_d), Image.LANCZOS)
    plate = Image.new('RGBA', (logo_d, logo_d), (0, 0, 0, 0))
    m = Image.new('L', (logo_d, logo_d), 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, logo_d - 1, logo_d - 1), radius=logo_d // 5, fill=255)
    plate.paste(logo, (0, 0), m)
    base.alpha_composite(plate, (pad, pad))
    f_brand = ImageFont.truetype(str(BOLD), round(unit * 3.4))
    f_unit = ImageFont.truetype(str(SEMI), round(unit * 1.9))
    bx = pad + logo_d + round(unit * 2)
    d.text((bx, pad + logo_d * 0.18), 'RIBAT RESIDENTIAL ACADEMY', font=f_brand, fill=WHITE)
    d.text((bx, pad + logo_d * 0.62), 'ALIGARH · INDIA', font=f_unit, fill=GOLD)

    # Bottom stack (built bottom-up): subtitle, title, proof circles
    f_title = ImageFont.truetype(str(BOLD), round(unit * (7.4 if w / h > 1.5 else 8.2)))
    f_sub = ImageFont.truetype(str(SEMI), round(unit * 3.0))
    max_w = w - 2 * pad
    lines = wrap(d, cfg['title'], f_title, max_w)
    lh = round(f_title.size * 1.12)
    y = h - pad - f_sub.size
    d.text((pad, y), cfg['sub'], font=f_sub, fill=GOLD)
    y -= round(unit * 2) + lh * len(lines)
    for i, line in enumerate(lines):
        d.text((pad, y + i * lh), line, font=f_title, fill=WHITE)

    cd = round(unit * (13 if w / h > 1.5 else 16))
    f_lab = ImageFont.truetype(str(BOLD), round(unit * 2.6))
    gap = round(unit * 3)
    cy = y - round(unit * 3) - cd - f_lab.size - round(unit * 1)
    cx = pad
    for photo, label in cfg['proof']:
        tw = d.textlength(label, font=f_lab)
        slot = max(cd, tw)
        cx_label = cx
        cx = cx + (slot - cd) / 2  # centre the circle in its slot
        cx = round(cx)
        ring = round(unit * 0.6)
        d.ellipse((cx - ring, cy - ring, cx + cd + ring, cy + cd + ring), fill=GOLD)
        base.alpha_composite(circle(photo, cd), (cx, cy))
        d.text((cx + (cd - tw) / 2, cy + cd + round(unit * 1)), label, font=f_lab, fill=WHITE)
        cx = round(cx_label + slot + gap)
    return base.convert('RGB')


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for slug, cfg in PAGES.items():
        for name, (w, h) in SIZES.items():
            img = compose(cfg, w, h)
            img.save(OUT / f'{slug}-{name}.jpg', 'JPEG', quality=84, optimize=True, progressive=True)
    print(f'wrote {len(PAGES) * len(SIZES)} images to {OUT.relative_to(ROOT)}')


if __name__ == '__main__':
    main()
