"""Build the editable sample résumé. Run with Python and reportlab."""
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "alex-chen-resume.pdf"
MARGIN = 54
W, H = A4
PAPER = colors.HexColor("#f8f7f4")
INK = colors.HexColor("#24221f")
MUTED = colors.HexColor("#605d57")
LINE = colors.HexColor("#dcd8d0")
ACCENT = colors.HexColor("#a13b2e")


def line(pdf, text, y, style):
    font, size, color = style
    pdf.setFont(font, size)
    pdf.setFillColor(color)
    pdf.drawString(MARGIN, y, text)


def section(pdf, title, y):
    pdf.setStrokeColor(LINE)
    pdf.setLineWidth(0.65)
    pdf.line(MARGIN, y + 18, W - MARGIN, y + 18)
    line(pdf, title, y, ("Courier-Bold", 10, ACCENT))


def entry(pdf, content, y):
    title, period, details = content
    line(pdf, title, y, ("Helvetica-Bold", 12, INK))
    line(pdf, period, y - 16, ("Courier", 9, MUTED))
    for index, detail in enumerate(details):
        line(pdf, detail, y - 34 - index * 15, ("Helvetica", 10.5, INK))


def build():
    pdf = canvas.Canvas(str(OUTPUT), pagesize=A4, invariant=1)
    pdf.setTitle("Alex Chen | Design Engineer")
    pdf.setAuthor("Studio Alex")
    pdf.setFillColor(PAPER)
    pdf.rect(0, 0, W, H, fill=1, stroke=0)
    line(pdf, "STUDIO ALEX  /  SAMPLE RESUME", 764, ("Courier-Bold", 10, ACCENT))
    line(pdf, "Alex Chen", 708, ("Times-Roman", 52, INK))
    line(pdf, "Independent design engineer", 675, ("Helvetica-Bold", 15, INK))
    line(pdf, "Shanghai, CN  |  hello@studioalex.example", 648, ("Courier", 10, MUTED))
    line(pdf, "Visual systems, frontend architecture, and the open web.", 615, ("Helvetica", 12, INK))
    section(pdf, "EXPERIENCE", 570)
    entry(pdf, ("Independent design engineer", "Studio Alex  /  2025 - Present", (
        "Design and build interfaces from initial sketches through production.",
        "Explore documentation design and tools for reading time-series data.",
    )), 540)
    entry(pdf, ("Frontend product engineer", "Common Form  /  2022 - 2025", (
        "Worked on accessible interaction patterns and shared component APIs.",
        "Documented design decisions and reviewed component implementations.",
    )), 450)
    section(pdf, "EDUCATION", 365)
    entry(pdf, ("BSc, Computer Science", "Sample education  /  2018 - 2022", (
        "Focus on human-computer interaction and web development.",
    )), 334)
    section(pdf, "TOOLBOX", 247)
    line(pdf, "TypeScript, React, Next.js, CSS, Figma, accessibility, technical writing", 219, ("Helvetica", 11, INK))
    pdf.showPage()
    pdf.save()


if __name__ == "__main__":
    build()
