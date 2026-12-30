#!/usr/bin/env python3
"""Build docs/resume.pdf from docs/profile.js.

The PDF includes name, location, GitHub, LinkedIn, skills, experience, and
education. It does not include email, phone, or birth date.
"""

from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

from reportlab.lib.colors import Color, HexColor, white
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    HRFlowable,
    KeepTogether,
    ListFlowable,
    ListItem,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
)

ROOT = Path(__file__).resolve().parents[1]
PROFILE_JS = ROOT / "docs" / "profile.js"
OUTPUT = ROOT / "docs" / "resume.pdf"

NAVY = HexColor("#1b2838")
INK = HexColor("#1a1f24")
MUTED = HexColor("#4d5b66")
RULE = HexColor("#c5d0d8")
ACCENT = HexColor("#1a6f9a")


def load_profile() -> dict:
    script = (
        "global.window = {};"
        "require(process.argv[1]);"
        "process.stdout.write(JSON.stringify(window.PROFILE));"
    )
    result = subprocess.run(
        ["node", "-e", script, str(PROFILE_JS)],
        check=True,
        capture_output=True,
        text=True,
    )
    return json.loads(result.stdout)


def register_fonts() -> tuple[str, str]:
    regular = Path("/usr/share/fonts/truetype/macos/Inter-Regular.ttf")
    bold = Path("/usr/share/fonts/truetype/macos/Inter-Bold.ttf")
    liberation = Path("/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf")
    liberation_bold = Path("/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf")
    if regular.exists() and bold.exists():
        pdfmetrics.registerFont(TTFont("ResumeSans", str(regular)))
        pdfmetrics.registerFont(TTFont("ResumeSans-Bold", str(bold)))
        return "ResumeSans", "ResumeSans-Bold"
    if liberation.exists() and liberation_bold.exists():
        pdfmetrics.registerFont(TTFont("ResumeSans", str(liberation)))
        pdfmetrics.registerFont(TTFont("ResumeSans-Bold", str(liberation_bold)))
        return "ResumeSans", "ResumeSans-Bold"
    return "Helvetica", "Helvetica-Bold"


def contact_line(profile: dict) -> str:
    parts = [profile.get("location") or ""]
    for item in profile.get("contact") or []:
        label = item.get("label")
        href = item.get("href")
        if label in {"GitHub", "LinkedIn"} and href:
            parts.append(href.replace("https://", "").replace("http://", ""))
    return "  ·  ".join(part for part in parts if part)


def month_label(value: str | None, present: bool = False) -> str:
    if present or value in (None, "", "present"):
        return "Present"
    months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    year, month = value.split("-")
    return f"{months[int(month) - 1]} {year}"


def skill_groups(profile: dict) -> list[tuple[str, str]]:
    groups: dict[str, list[str]] = {}
    order: list[str] = []
    for skill in profile.get("skills") or []:
        name = skill.get("name") if isinstance(skill, dict) else str(skill)
        if not name:
            continue
        category = skill.get("category") if isinstance(skill, dict) else "Skills"
        category = category or "Skills"
        if category not in groups:
            groups[category] = []
            order.append(category)
        groups[category].append(name)
    return [(category, ", ".join(groups[category])) for category in order]


def build_styles(regular: str, bold: str) -> dict[str, ParagraphStyle]:
    return {
        "name": ParagraphStyle("name", fontName=bold, fontSize=18, leading=22, textColor=NAVY, spaceAfter=1),
        "tagline": ParagraphStyle("tagline", fontName=regular, fontSize=10.5, leading=13, textColor=ACCENT, spaceAfter=3),
        "contact": ParagraphStyle("contact", fontName=regular, fontSize=8.5, leading=11, textColor=MUTED, spaceAfter=6),
        "about": ParagraphStyle("about", fontName=regular, fontSize=9.5, leading=12.5, textColor=INK, spaceAfter=6),
        "heading": ParagraphStyle("heading", fontName=bold, fontSize=11, leading=13, textColor=NAVY, spaceBefore=6, spaceAfter=3),
        "role": ParagraphStyle("role", fontName=bold, fontSize=10, leading=12.5, textColor=INK),
        "meta": ParagraphStyle("meta", fontName=regular, fontSize=8.5, leading=11, textColor=MUTED, spaceAfter=2),
        "body": ParagraphStyle("body", fontName=regular, fontSize=9, leading=12, textColor=INK, spaceAfter=2),
        "skill": ParagraphStyle("skill", fontName=regular, fontSize=9, leading=12, textColor=INK, spaceAfter=1),
        "bullet": ParagraphStyle("bullet", fontName=regular, fontSize=9, leading=11.5, textColor=INK),
    }


def bullets(items: list[str], style: ParagraphStyle) -> ListFlowable:
    return ListFlowable(
        [ListItem(Paragraph(item, style), leftIndent=8) for item in items],
        bulletType="bullet",
        start="•",
        leftIndent=12,
        bulletFontName=style.fontName,
        bulletFontSize=8.5,
        spaceBefore=0,
        spaceAfter=4,
    )


def build_story(profile: dict, styles: dict[str, ParagraphStyle]) -> list:
    story = [
        Paragraph(profile.get("name") or "", styles["name"]),
        Paragraph(profile.get("tagline") or "", styles["tagline"]),
        Paragraph(contact_line(profile), styles["contact"]),
        HRFlowable(width="100%", thickness=0.6, color=RULE, spaceAfter=8),
    ]
    if profile.get("about"):
        story.append(Paragraph(profile["about"], styles["about"]))

    story.append(Paragraph("Skills", styles["heading"]))
    for category, names in skill_groups(profile):
        story.append(Paragraph(f"<b>{category}.</b> {names}", styles["skill"]))

    story.append(Paragraph("Experience", styles["heading"]))
    for job in profile.get("experience") or []:
        block = [
            Paragraph(job.get("title") or "", styles["role"]),
            Paragraph(
                " · ".join(
                    part
                    for part in [
                        job.get("company") or "",
                        job.get("type") or "",
                        f"{month_label(job.get('start'))} – {month_label(job.get('end'), job.get('end') in (None, ''))}",
                    ]
                    if part
                ),
                styles["meta"],
            ),
        ]
        if job.get("description"):
            block.append(Paragraph(job["description"], styles["body"]))
        if job.get("achievements"):
            block.append(bullets(job["achievements"], styles["bullet"]))
        story.append(KeepTogether(block))

    story.append(Paragraph("Education", styles["heading"]))
    for item in profile.get("education") or []:
        block = [
            Paragraph(item.get("title") or "", styles["role"]),
            Paragraph(
                " · ".join(part for part in [item.get("company") or "", item.get("period") or ""] if part),
                styles["meta"],
            ),
        ]
        if item.get("description"):
            block.append(Paragraph(item["description"], styles["body"]))
        if item.get("achievements"):
            block.append(bullets(item["achievements"], styles["bullet"]))
        story.append(KeepTogether(block))

    story.append(Spacer(1, 8))
    return story


def draw_page(canvas, doc) -> None:
    canvas.saveState()
    canvas.setFillColor(NAVY)
    canvas.rect(0, A4[1] - 8, A4[0], 8, fill=1, stroke=0)
    canvas.setFillColor(MUTED)
    canvas.setFont("Helvetica", 8)
    canvas.drawString(18 * mm, 10 * mm, "Marcus Vahtra")
    canvas.drawRightString(A4[0] - 18 * mm, 10 * mm, f"{doc.page}")
    canvas.restoreState()


def main() -> int:
    profile = load_profile()
    regular, bold = register_fonts()
    styles = build_styles(regular, bold)
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    doc = SimpleDocTemplate(
        str(OUTPUT),
        pagesize=A4,
        leftMargin=18 * mm,
        rightMargin=18 * mm,
        topMargin=14 * mm,
        bottomMargin=14 * mm,
        title=f"{profile.get('name', 'Resume')} Resume",
        author=profile.get("name") or "",
    )
    doc.build(build_story(profile, styles), onFirstPage=draw_page, onLaterPages=draw_page)
    print(f"Wrote {OUTPUT}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
