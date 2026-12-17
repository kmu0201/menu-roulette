#!/usr/bin/env python3
"""오늘뭐먹지? PWA 앱 아이콘 생성기.

다크 배경 + 카테고리 색상의 돌림판 + 가운데 🍔 로 구성된 아이콘을
고해상도로 그린 뒤 LANCZOS 로 줄여서 아래 파일을 만든다.

    icon-192.png            (192x192, purpose any, 둥근 모서리)
    icon-512.png            (512x512, purpose any, 둥근 모서리)
    icon-maskable-192.png   (192x192, purpose maskable, 풀블리드 + 안전영역)
    icon-maskable-512.png   (512x512, purpose maskable, 풀블리드 + 안전영역)
    apple-touch-icon.png    (180x180, iOS 홈 화면용, 풀블리드 정사각)

사용법:  python3 tools/make_icons.py      (저장소 루트 기준 경로로 저장)
"""
import math
import os

from PIL import Image, ImageDraw, ImageFilter, ImageFont

SEG_COLORS = ["#FF6B6B", "#FFD93D", "#4ECDC4", "#4DABF7",
              "#8B7CF6", "#FF9F43", "#6BCB77"]
BG_TOP = (0x24, 0x1B, 0x2E)
BG_BOTTOM = (0x0B, 0x0A, 0x0F)
INK = (0x0E, 0x0D, 0x12)
EMOJI_FONT = "/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf"

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def hex_rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def vertical_gradient(size, top, bottom):
    img = Image.new("RGB", (1, size), top)
    px = img.load()
    for y in range(size):
        t = y / max(1, size - 1)
        px[0, y] = tuple(round(top[i] + (bottom[i] - top[i]) * t) for i in range(3))
    return img.resize((size, size), Image.BILINEAR)


def glow(size, cx, cy, r, color, alpha, blur):
    layer = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=color + (alpha,))
    return layer.filter(ImageFilter.GaussianBlur(blur))


def vertical_shade(size, box, strength=70):
    """box 영역 안에서 위는 밝고 아래는 어두운 그라데이션 (입체감)."""
    layer = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    x0, y0, x1, y1 = [int(v) for v in box]
    h = max(1, y1 - y0)
    mid = y0 + int(h * 0.42)
    for y in range(y0, y1):
        if y < mid:
            a = int(strength * (1 - (y - y0) / max(1, mid - y0)))
            d.line([(x0, y), (x1, y)], fill=(255, 255, 255, a))
        else:
            a = int(strength * 1.1 * ((y - mid) / max(1, y1 - mid)))
            d.line([(x0, y), (x1, y)], fill=(0, 0, 0, a))
    return layer


def emoji_glyph(ch, target):
    font = ImageFont.truetype(EMOJI_FONT, 109)
    canvas = Image.new("RGBA", (160, 160), (0, 0, 0, 0))
    ImageDraw.Draw(canvas).text((10, 10), ch, font=font, embedded_color=True)
    bbox = canvas.getbbox()
    glyph = canvas.crop(bbox)
    scale = target / max(glyph.width, glyph.height)
    return glyph.resize((max(1, round(glyph.width * scale)),
                        max(1, round(glyph.height * scale))), Image.LANCZOS)


def draw_icon(size=2048, scale=1.0, rounded=True, radius_ratio=0.218):
    S = size
    cx = cy = S / 2

    # ── 배경 ──────────────────────────────────────────
    bg = vertical_gradient(S, BG_TOP, BG_BOTTOM).convert("RGBA")
    for args in ((S * 0.14, S * -0.02, S * 0.62, (128, 86, 168), 105, S * 0.13),
                 (S * 0.94, S * 0.10, S * 0.52, (255, 138, 61), 92, S * 0.12),
                 (S * 0.52, S * 1.04, S * 0.58, (32, 118, 128), 96, S * 0.13)):
        bg = Image.alpha_composite(bg, glow(S, *args))

    k = scale  # 안전영역 확보용 배율
    R = S * 0.352 * k

    # ── 돌림판 그림자 ─────────────────────────────────
    shadow = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    ds = ImageDraw.Draw(shadow)
    ds.ellipse([cx - R * 1.02, cy - R * 0.96 + S * 0.028,
                cx + R * 1.02, cy + R * 1.08 + S * 0.028], fill=(0, 0, 0, 150))
    bg = Image.alpha_composite(bg, shadow.filter(ImageFilter.GaussianBlur(S * 0.022)))

    # ── 조각 ──────────────────────────────────────────
    wheel = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    dw = ImageDraw.Draw(wheel)
    n = len(SEG_COLORS)
    seg = 360 / n
    start0 = -90 - seg / 2
    for i, c in enumerate(SEG_COLORS):
        a0 = start0 + i * seg
        dw.pieslice([cx - R, cy - R, cx + R, cy + R], a0, a0 + seg,
                    fill=hex_rgb(c) + (255,))

    shade = vertical_shade(S, (cx - R, cy - R, cx + R, cy + R), strength=64)
    smask = Image.new("L", (S, S), 0)
    ImageDraw.Draw(smask).ellipse([cx - R, cy - R, cx + R, cy + R], fill=255)
    shade.putalpha(Image.composite(shade.getchannel("A"), Image.new("L", (S, S), 0), smask))
    wheel = Image.alpha_composite(wheel, shade)

    dw = ImageDraw.Draw(wheel)
    for i in range(n):
        a = math.radians(start0 + i * seg)
        dw.line([cx, cy, cx + R * math.cos(a), cy + R * math.sin(a)],
                fill=(14, 13, 18, 170), width=max(2, round(S * 0.0052)))
    dw.ellipse([cx - R, cy - R, cx + R, cy + R],
               outline=(255, 255, 255, 64), width=max(2, round(S * 0.0062)))
    bg = Image.alpha_composite(bg, wheel)

    # ── 포인터 ────────────────────────────────────────
    ptr = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    dp = ImageDraw.Draw(ptr)
    half = S * 0.042 * k
    top = cy - R - S * 0.014 * k
    tip = cy - R + S * 0.070 * k
    dp.polygon([(cx - half, top), (cx + half, top), (cx, tip)], fill=(255, 255, 255, 255))
    # 꼭짓점 살짝 둥글게
    r_corner = half * 0.22
    for px_, py_ in ((cx - half, top), (cx + half, top), (cx, tip)):
        dp.ellipse([px_ - r_corner, py_ - r_corner, px_ + r_corner, py_ + r_corner],
                   fill=(255, 255, 255, 255))
    ps = ptr.filter(ImageFilter.GaussianBlur(S * 0.006))
    ps.putalpha(ps.getchannel("A").point(lambda v: int(v * 0.34)))
    bg = Image.alpha_composite(bg, ps)
    bg = Image.alpha_composite(bg, ptr)

    # ── 가운데 원 + 🍔 ────────────────────────────────
    hub_r = R * 0.44
    hub = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    dh = ImageDraw.Draw(hub)
    dh.ellipse([cx - hub_r, cy - hub_r, cx + hub_r, cy + hub_r], fill=INK + (255,))
    dh.ellipse([cx - hub_r, cy - hub_r, cx + hub_r, cy + hub_r],
               outline=(255, 255, 255, 46), width=max(2, round(S * 0.005)))
    bg = Image.alpha_composite(bg, hub)

    glyph = emoji_glyph("🍔", hub_r * 1.42)
    bg.alpha_composite(glyph, (round(cx - glyph.width / 2), round(cy - glyph.height / 2)))

    # ── 마스크 ────────────────────────────────────────
    if rounded:
        mask = Image.new("L", (S, S), 0)
        ImageDraw.Draw(mask).rounded_rectangle(
            [0, 0, S - 1, S - 1], radius=round(S * radius_ratio), fill=255)
        out = Image.new("RGBA", (S, S), (0, 0, 0, 0))
        out.paste(bg, (0, 0), mask)
        return out
    return bg.convert("RGB")


def save(img, size, name, background=None):
    out = img.resize((size, size), Image.LANCZOS)
    path = os.path.join(ROOT, name)
    if background is None:
        out.save(path, "PNG", optimize=True)
    else:
        flat = Image.new("RGB", (size, size), background)
        flat.paste(out.convert("RGB"), (0, 0), out.getchannel("A") if out.mode == "RGBA" else None)
        flat.save(path, "PNG", optimize=True)
    print(f"{name}: {size}x{size} ({os.path.getsize(path) / 1024:.1f} KB)")


def main():
    any_icon = draw_icon(2048, scale=1.0, rounded=True)
    save(any_icon, 512, "icon-512.png")
    save(any_icon, 192, "icon-192.png")

    maskable = draw_icon(2048, scale=0.86, rounded=False)
    save(maskable, 512, "icon-maskable-512.png", background=BG_BOTTOM)
    save(maskable, 192, "icon-maskable-192.png", background=BG_BOTTOM)

    # iOS 는 자체적으로 둥글게 잘라 쓰므로 풀블리드 정사각 + 투명도 없이 저장
    apple = draw_icon(2048, scale=0.94, rounded=False)
    save(apple, 180, "apple-touch-icon.png", background=BG_BOTTOM)


if __name__ == "__main__":
    main()
