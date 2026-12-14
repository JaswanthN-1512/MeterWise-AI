from io import BytesIO

from PIL import Image, ImageDraw, ImageFont


def _load_font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    for candidate in (
        "arial.ttf",
        "DejaVuSans-Bold.ttf",
        "DejaVuSans.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ):
        try:
            return ImageFont.truetype(candidate, size=size)
        except OSError:
            continue
    return ImageFont.load_default()


def generate_report_og_image(
    *,
    monthly_savings: str,
    annual_savings: str,
    current_spend: str,
    optimized_spend: str,
    savings_percent: str,
    workload_count: int,
) -> bytes:
    """Render a 1200x630 PNG Open Graph preview image containing only sanitized metrics."""
    width, height = 1200, 630
    image = Image.new("RGB", (width, height), color=(11, 17, 32))  # #0B1120
    draw = ImageDraw.Draw(image)

    # Subtle outer card frame
    draw.rounded_rectangle(
        [(36, 36), (width - 36, height - 36)],
        radius=28,
        fill=(17, 24, 39),  # #111827
        outline=(51, 65, 85),  # #334155
        width=2,
    )

    # Top accent pill
    draw.rounded_rectangle(
        [(80, 76), (340, 120)],
        radius=22,
        fill=(30, 58, 138),
        outline=(59, 130, 246),
        width=2,
    )

    font_badge = _load_font(22)
    font_label = _load_font(26)
    font_hero = _load_font(78)
    font_sub = _load_font(34)
    font_metric_val = _load_font(40)
    font_footer = _load_font(22)

    draw.text((104, 86), "MeterWise AI Report", fill=(191, 219, 254), font=font_badge)
    subtitle = (
        f"Estimated Monthly Savings ({workload_count} "
        f"workload{'s' if workload_count != 1 else ''})"
    )
    draw.text(
        (80, 152),
        subtitle,
        fill=(148, 163, 184),
        font=font_label,
    )
    draw.text(
        (80, 200),
        f"${monthly_savings} / mo",
        fill=(16, 185, 129),  # #10B981
        font=font_hero,
    )
    draw.text(
        (80, 305),
        f"${annual_savings} / yr  •  {savings_percent}% reduction",
        fill=(249, 250, 251),
        font=font_sub,
    )

    # Bottom metric boxes
    boxes = [
        ("Current Spend", f"${current_spend}/mo", (249, 250, 251)),
        ("Optimized Spend", f"${optimized_spend}/mo", (6, 182, 212)),
    ]
    x_positions = [80, 620]
    for (title, val, val_color), x in zip(boxes, x_positions, strict=True):
        draw.rounded_rectangle(
            [(x, 390), (x + 500, 520)],
            radius=18,
            fill=(11, 17, 32),
            outline=(51, 65, 85),
            width=2,
        )
        draw.text((x + 28, 412), title, fill=(148, 163, 184), font=font_badge)
        draw.text((x + 28, 452), val, fill=val_color, font=font_metric_val)

    draw.text(
        (80, 550),
        "Deterministic LLM pricing audit • Official provider rates",
        fill=(100, 116, 139),
        font=font_footer,
    )

    buffer = BytesIO()
    image.save(buffer, format="PNG", optimize=True)
    return buffer.getvalue()
