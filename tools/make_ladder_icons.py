#!/usr/bin/env python3
"""사다리타기 PWA 앱 아이콘 생성기.

오늘뭐먹지?(tools/make_icons.py)와 같은 다크 배경·그라데이션 스타일 위에
사다리(두 개의 세로 기둥 + 가로줄)를 그려 아래 파일을 만든다.

    ladder-icon-192.png            (192x192, purpose any, 둥근 모서리)
    ladder-icon-512.png            (512x512, purpose any, 둥근 모서리)
    ladder-icon-maskable-192.png   (192x192, purpose maskable, 풀블리드 + 안전영역)
    ladder-icon-maskable-512.png   (512x512, purpose maskable, 풀블리드 + 안전영역)
    ladder-apple-touch-icon.png    (180x180, iOS 홈 화면용, 풀블리드 정사각)

사용법:  python3 tools/make_ladder_icons.py      (저장소 루트 기준 경로로 저장)
"""
import os

from PIL import Image, ImageDraw, ImageFilter

BG_TOP = (0x24, 0x1B, 0x2E)
BG_BOTTOM = (0x0B, 0x0A, 0x0F)
RAIL_TOP = (0xFF, 0xB4, 0x6A)
RAIL_BOTTOM = (0xFF, 0x6A, 0x5E)
RUNG = (0xFF, 0xF3, 0xE6)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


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


def rounded_line(draw, p0, p1, width, fill):
    """양 끝이 둥근 선."""
    p0 = (round(p0[0]), round(p0[1]))
    p1 = (round(p1[0]), round(p1[1]))
    width = max(1, round(width))
    r = width / 2
    draw.line([p0, p1], fill=fill, width=width)
    for (x, y) in (p0, p1):
        draw.ellipse([x - r, y - r, x + r, y + r], fill=fill)


def gradient_bar(size, box, top, bottom, radius):
    """box 안에 세로 그라데이션 라운드 막대."""
    x0, y0, x1, y1 = [int(v) for v in box]
    h = max(1, y1 - y0)
    grad = Image.new("RGB", (1, h), top)
    px = grad.load()
    for y in range(h):
        t = y / max(1, h - 1)
        px[0, y] = tuple(round(top[i] + (bottom[i] - top[i]) * t) for i in range(3))
    grad = grad.resize((max(1, x1 - x0), h), Image.BILINEAR).convert("RGBA")
    mask = Image.new("L", grad.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, grad.width - 1, grad.height - 1],
                                           radius=max(1, int(radius)), fill=255)
    grad.putalpha(mask)
    layer = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    layer.alpha_composite(grad, (x0, y0))
    return layer


def draw_ladder_icon(size=2048, scale=1.0, rounded=True, radius_ratio=0.218):
    S = size
    cx = cy = S / 2
    k = scale

    # ── 배경 (오늘뭐먹지?와 같은 톤) ───────────────────
    bg = vertical_gradient(S, BG_TOP, BG_BOTTOM).convert("RGBA")
    for args in ((S * 0.14, S * -0.02, S * 0.62, (128, 86, 168), 105, S * 0.13),
                 (S * 0.94, S * 0.10, S * 0.52, (255, 138, 61), 92, S * 0.12),
                 (S * 0.52, S * 1.04, S * 0.58, (32, 118, 128), 96, S * 0.13)):
        bg = Image.alpha_composite(bg, glow(S, *args))

    # ── 사다리 치수 ───────────────────────────────────
    half_gap = S * 0.150 * k        # 기둥 간격(중심에서 좌우)
    top_y = cy - S * 0.300 * k
    bot_y = cy + S * 0.300 * k
    rail_w = S * 0.072 * k          # 기둥 두께
    rung_w = S * 0.056 * k          # 가로줄 두께
    n_rungs = 5

    # ── 빛무리 + 그림자 ───────────────────────────────
    aura = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    da = ImageDraw.Draw(aura)
    for i in range(n_rungs):
        y = top_y + (bot_y - top_y) * i / (n_rungs - 1)
        da.ellipse([cx - half_gap * 1.1, y - S * 0.05, cx + half_gap * 1.1, y + S * 0.05],
                   fill=(255, 138, 61, 120))
    bg = Image.alpha_composite(bg, aura.filter(ImageFilter.GaussianBlur(S * 0.055)))

    shadow = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    ds = ImageDraw.Draw(shadow)
    off = S * 0.028
    rounded_line(ds, (cx - half_gap, top_y + off), (cx - half_gap, bot_y + off), rail_w, (0, 0, 0, 170))
    rounded_line(ds, (cx + half_gap, top_y + off), (cx + half_gap, bot_y + off), rail_w, (0, 0, 0, 170))
    for i in range(n_rungs):
        y = top_y + (bot_y - top_y) * i / (n_rungs - 1) + off
        rounded_line(ds, (cx - half_gap, y), (cx + half_gap, y), rung_w, (0, 0, 0, 170))
    bg = Image.alpha_composite(bg, shadow.filter(ImageFilter.GaussianBlur(S * 0.020)))

    # ── 가로줄 (흰 크림색) ────────────────────────────
    rungs = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    dr = ImageDraw.Draw(rungs)
    for i in range(n_rungs):
        y = top_y + (bot_y - top_y) * i / (n_rungs - 1)
        rounded_line(dr, (cx - half_gap, y), (cx + half_gap, y), rung_w, RUNG + (255,))
        # 윗면 하이라이트
        hl = max(2, round(rung_w * 0.16))
        hl = int(hl)
        dr.line([(cx - half_gap + rung_w * 0.6, y - rung_w * 0.22),
                 (cx + half_gap - rung_w * 0.6, y - rung_w * 0.22)],
                fill=(255, 255, 255, 150), width=hl)
    bg = Image.alpha_composite(bg, rungs)

    # ── 세로 기둥 (주황→코랄 그라데이션) ──────────────
    for sign in (-1, 1):
        x = cx + sign * half_gap
        box = (x - rail_w / 2, top_y - rail_w / 2, x + rail_w / 2, bot_y + rail_w / 2)
        bg = Image.alpha_composite(bg, gradient_bar(S, box, RAIL_TOP, RAIL_BOTTOM, rail_w / 2))
        # 기둥 하이라이트
        hl = Image.new("RGBA", (S, S), (0, 0, 0, 0))
        dhl = ImageDraw.Draw(hl)
        dhl.rounded_rectangle([x - rail_w * 0.30, top_y - rail_w * 0.22,
                               x - rail_w * 0.12, bot_y + rail_w * 0.22],
                              radius=max(1, round(rail_w * 0.09)), fill=(255, 255, 255, 96))
        bg = Image.alpha_composite(bg, hl)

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
    any_icon = draw_ladder_icon(2048, scale=1.0, rounded=True)
    save(any_icon, 512, "ladder-icon-512.png")
    save(any_icon, 192, "ladder-icon-192.png")

    maskable = draw_ladder_icon(2048, scale=0.86, rounded=False)
    save(maskable, 512, "ladder-icon-maskable-512.png", background=BG_BOTTOM)
    save(maskable, 192, "ladder-icon-maskable-192.png", background=BG_BOTTOM)

    apple = draw_ladder_icon(2048, scale=0.94, rounded=False)
    save(apple, 180, "ladder-apple-touch-icon.png", background=BG_BOTTOM)


if __name__ == "__main__":
    main()
