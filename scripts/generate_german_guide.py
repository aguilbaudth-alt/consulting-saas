from io import BytesIO
from pathlib import Path

from pypdf import PdfReader
from reportlab.lib.colors import HexColor, white
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "client/public/guides/Supplier_Audit_Guide_Thailand.pdf"
OUTPUT = ROOT / "client/public/guides/Supplier_Audit_Guide_Thailand_DE.pdf"

PAGE_WIDTH, PAGE_HEIGHT = A4
BLUE = HexColor("#173b8f")
GREEN = HexColor("#00966d")
DARK = HexColor("#172033")
MUTED = HexColor("#526174")
LIGHT_BLUE = HexColor("#2aabe2")


def paragraph_style(name, size=10, leading=13, color=DARK, bold=False, align=0):
    return ParagraphStyle(
        name,
        fontName="Helvetica-Bold" if bold else "Helvetica",
        fontSize=size,
        leading=leading,
        textColor=color,
        alignment=align,
        spaceAfter=0,
    )


BODY = paragraph_style("body", 9.2, 12.5, MUTED)
SMALL = paragraph_style("small", 7.5, 9.5, MUTED)
SMALL_BOLD = paragraph_style("small-bold", 8.2, 10, DARK, True)
TIP = paragraph_style("tip", 7.4, 9.4, GREEN)
INTRO = paragraph_style("intro", 10, 14.5, MUTED)


def draw_paragraph(pdf, text, style, x, top, width, height=200):
    story = Paragraph(text, style)
    _, used_height = story.wrap(width, height)
    story.drawOn(pdf, x, top - used_height)
    return used_height


def draw_logo(pdf, x=42, y=PAGE_HEIGHT - 55):
    pdf.setFont("Helvetica-Bold", 10)
    pdf.setFillColor(BLUE)
    pdf.drawString(x, y, "LEANOVEX")
    width = pdf.stringWidth("LEANOVEX", "Helvetica-Bold", 10)
    pdf.setFont("Helvetica", 10)
    pdf.setFillColor(GREEN)
    pdf.drawString(x + width + 3, y, "Consulting")


def draw_footer(pdf):
    pdf.setFillColor(GREEN)
    pdf.rect(0, 0, PAGE_WIDTH, 16, fill=1, stroke=0)


def draw_section_header(pdf, title="Warnsignale"):
    pdf.setFillColor(BLUE)
    pdf.rect(0, PAGE_HEIGHT - 78, PAGE_WIDTH, 50, fill=1, stroke=0)
    pdf.setFillColor(white)
    pdf.setFont("Helvetica-Bold", 17)
    pdf.drawCentredString(PAGE_WIDTH / 2, PAGE_HEIGHT - 60, title)


def draw_flag(pdf, number, title, body, tip, x, top, width):
    radius = 11
    pdf.setFillColor(GREEN)
    pdf.circle(x + radius, top - radius, radius, fill=1, stroke=0)
    pdf.setFillColor(white)
    pdf.setFont("Helvetica-Bold", 10)
    pdf.drawCentredString(x + radius, top - radius - 3.5, str(number))
    text_x = x
    cursor = top - 32
    cursor -= draw_paragraph(pdf, title, SMALL_BOLD, text_x, cursor, width)
    cursor -= 4
    cursor -= draw_paragraph(pdf, body, SMALL, text_x, cursor, width)
    cursor -= 5
    draw_paragraph(pdf, f"<b>Tipp:</b> {tip}", TIP, text_x, cursor, width)


FLAGS = [
    (
        1,
        "Unrealistische Lieferzeitversprechen",
        "Versprechen extrem kurzer Lieferzeiten außerhalb der Branchenstandards können darauf hindeuten, dass ein Werk seine tatsächlichen Kapazitäten falsch darstellt.",
        "Fordern Sie aktuelle Produktionspläne oder Lieferzeitaufzeichnungen an, um zu prüfen, ob die Zusagen zur realen Kapazität passen.",
    ),
    (
        2,
        "Widersprüchliche Produktionsaufzeichnungen",
        "Abweichungen oder fehlende Daten in Bestands-, Qualitäts- oder Mengenprotokollen sprechen für schwaches Management oder den Versuch, Fehler zu verbergen.",
        "Lassen Sie sich aktuelle Aufzeichnungen zeigen und prüfen Sie, ob die Daten vollständig, unterschrieben und regelmäßig aktualisiert sind.",
    ),
    (
        3,
        "Übermäßige Untervergabe",
        "Wenn ein Werk den Großteil seiner Produktion auslagert, verlieren Sie Transparenz und Kontrolle. Häufig sind uneinheitliche Qualität und unklare Verantwortlichkeiten die Folge.",
        "Fragen Sie, welche Prozesse intern durchgeführt werden, und verlangen Sie einen Besuch bei allen beteiligten Unterauftragnehmern.",
    ),
    (
        4,
        "Mangelhafte Kommunikation mit technischen Mitarbeitern",
        "Missverständnisse mit Ingenieuren, Qualitätssicherung oder Produktionsplanung führen zu kostspieligen Fehlern.",
        "Verlassen Sie sich nicht nur auf den Vertrieb. Bitten Sie um ein Gespräch mit den technischen Mitarbeitern des Werks.",
    ),
    (
        5,
        "Kein dokumentierter Qualitätskontrollprozess",
        "Ohne klare Verfahren und Aufzeichnungen können Sie sich nicht auf eine gleichbleibende Produktqualität verlassen.",
        "Fordern Sie aktuelle Prüfberichte, Checklisten oder NCR-Protokolle an.",
    ),
    (
        6,
        "Der Eigentümer kümmert sich persönlich um alles",
        "Wenn eine Person sämtliche Entscheidungen kontrolliert, entstehen häufig Engpässe und Risiken, sobald Probleme auftreten oder das Unternehmen wächst.",
        "Fragen Sie, wer Qualität und Produktionsplanung verantwortet. Achten Sie auf klar definierte Rollen und delegierte Zuständigkeiten.",
    ),
    (
        7,
        "Keine Material- oder Chargenrückverfolgbarkeit",
        "Ohne Chargenverfolgung können Sie Fehler nicht untersuchen und Rückrufe nicht kontrollieren.",
        "Fragen Sie, wie ein Fertigteil bis zu Rohmaterialien oder Bedienern zurückverfolgt wird.",
    ),
    (
        8,
        "Blindes Einverständnis mit allen Anforderungen",
        "Ein Werk, das immer 'kein Problem' sagt, hat Ihre Anforderungen möglicherweise nicht vollständig verstanden oder scheut sich, Grenzen offenzulegen.",
        "Schildern Sie ein realistisches Szenario und prüfen Sie, ob durchdachte Rückfragen gestellt oder Bedenken geäußert werden.",
    ),
    (
        9,
        "Hohe Fluktuation bei den Bedienern",
        "Häufige Personalwechsel führen zu schwankender Leistung und ständigem Schulungsbedarf. Dadurch wird die Produktqualität gefährdet.",
        "Fragen Sie, wie lange die wichtigsten Mitarbeiter in Qualität und Produktion bereits im Unternehmen sind.",
    ),
    (
        10,
        "Drängen auf zu große Aufträge in kurzer Zeit",
        "Druck, früh große Mengen zu beauftragen, kann auf wirtschaftliche Not oder die Absicht hindeuten, Ihren Auftrag ohne Transparenz auszulagern.",
        "Beginnen Sie mit einem kleinen Probelauf, um Leistung und Zuverlässigkeit zu bewerten.",
    ),
]


def extract_source_images():
    source = PdfReader(SOURCE)
    cover = ImageReader(BytesIO(source.pages[0].images[0].data))
    closing = ImageReader(BytesIO(source.pages[5].images[0].data))
    return cover, closing


def build_pdf():
    cover_image, closing_image = extract_source_images()
    pdf = canvas.Canvas(str(OUTPUT), pagesize=A4)
    pdf.setTitle("10 Warnsignale beim Sourcing von Lieferanten in Thailand")
    pdf.setAuthor("LEANOVEX Consulting")

    # Page 1 - Cover
    draw_logo(pdf)
    title = paragraph_style("cover-title", 28, 32, BLUE, True, TA_CENTER)
    subtitle = paragraph_style("cover-subtitle", 10, 14, MUTED, False, TA_CENTER)
    draw_paragraph(
        pdf,
        "10 Warnsignale beim<br/>Sourcing von Lieferanten<br/>in Thailand",
        title,
        70,
        PAGE_HEIGHT - 120,
        PAGE_WIDTH - 140,
        180,
    )
    draw_paragraph(
        pdf,
        "Eine kompakte Audit-Checkliste für Produktionsverantwortliche<br/>und Sourcing-Teams von LEANOVEX Consulting.",
        subtitle,
        80,
        PAGE_HEIGHT - 285,
        PAGE_WIDTH - 160,
        80,
    )
    pdf.drawImage(cover_image, 42, 152, width=PAGE_WIDTH - 84, height=260, preserveAspectRatio=True, anchor="c")
    draw_footer(pdf)
    pdf.showPage()

    # Page 2 - Introduction
    pdf.setFillColor(BLUE)
    pdf.setFont("Helvetica-Bold", 24)
    pdf.drawString(42, PAGE_HEIGHT - 70, "Einleitung")
    intro_texts = [
        "Die Beschaffung in Thailand eröffnet große Chancen, ist jedoch auch mit Risiken verbunden. Ganz gleich, ob Sie einen neuen Lieferanten qualifizieren oder einen bestehenden bewerten: Diese Warnsignale sind frühe Hinweise, die Sie nicht ignorieren sollten.",
        "LEANOVEX Consulting hat in den vergangenen 16 Jahren Hunderte von Werken in Thailand und Südostasien besucht. Dieser Leitfaden fasst diese Felderfahrung in zehn Anzeichen zusammen, die darauf hindeuten, dass ein Produktionspartner Ihre Erwartungen möglicherweise nicht erfüllt.",
        "Nutzen Sie diese Checkliste, um unzuverlässige Partner zu vermeiden und Ihre Lieferkette zu schützen.",
    ]
    cursor = PAGE_HEIGHT - 115
    for text in intro_texts:
        cursor -= draw_paragraph(pdf, text, INTRO, 42, cursor, PAGE_WIDTH - 84)
        cursor -= 18
    draw_footer(pdf)
    pdf.showPage()

    # Pages 3 and 4 - Flags 1 to 8
    for start in (0, 4):
        draw_section_header(pdf)
        positions = [
            (42, PAGE_HEIGHT - 120),
            (PAGE_WIDTH / 2 + 12, PAGE_HEIGHT - 120),
            (42, PAGE_HEIGHT - 390),
            (PAGE_WIDTH / 2 + 12, PAGE_HEIGHT - 390),
        ]
        for data, (x, top) in zip(FLAGS[start : start + 4], positions):
            draw_flag(pdf, *data, x, top, PAGE_WIDTH / 2 - 66)
        draw_footer(pdf)
        pdf.showPage()

    # Page 5 - Flags 9 and 10 plus conclusion
    draw_section_header(pdf)
    draw_flag(pdf, *FLAGS[8], 42, PAGE_HEIGHT - 125, PAGE_WIDTH / 2 - 66)
    draw_flag(pdf, *FLAGS[9], PAGE_WIDTH / 2 + 12, PAGE_HEIGHT - 125, PAGE_WIDTH / 2 - 66)
    pdf.setFillColor(BLUE)
    pdf.setFont("Helvetica-Bold", 14)
    pdf.drawString(42, PAGE_HEIGHT - 430, "Abschließender Tipp: Warten Sie nicht auf eine Krise")
    conclusion = (
        "Warnsignale frühzeitig zu erkennen ist entscheidend, aber nur die halbe Aufgabe. Viele kostspielige "
        "Lieferantenprobleme werden erst sichtbar, wenn es zu spät ist: fehlgeschlagene Lieferungen, unerwartete "
        "Stillstände, verborgene Qualitätsprobleme oder Compliance-Verstöße. Deshalb sind proaktive "
        "Lieferantenaudits kein Luxus, sondern eine sinnvolle Investition in die Zuverlässigkeit Ihrer Lieferkette."
    )
    draw_paragraph(pdf, conclusion, BODY, 42, PAGE_HEIGHT - 455, PAGE_WIDTH - 84)
    draw_footer(pdf)
    pdf.showPage()

    # Page 6 - Call to action
    draw_logo(pdf)
    pdf.drawImage(closing_image, 42, PAGE_HEIGHT - 330, width=PAGE_WIDTH - 84, height=230, preserveAspectRatio=True, anchor="c")
    pdf.setFillColor(BLUE)
    pdf.setFont("Helvetica-Bold", 20)
    pdf.drawString(42, PAGE_HEIGHT - 365, "Bereit, Ihren Lieferanten zu qualifizieren?")
    pdf.setFont("Helvetica-Bold", 9)
    pdf.setFillColor(DARK)
    pdf.drawString(42, PAGE_HEIGHT - 395, "Website:")
    pdf.setFillColor(LIGHT_BLUE)
    pdf.drawString(82, PAGE_HEIGHT - 395, "www.leanovex.com/de/contact")
    pdf.setFillColor(DARK)
    pdf.setFont("Helvetica-Bold", 10)
    pdf.drawString(42, PAGE_HEIGHT - 425, "Wir helfen Ihnen, Vertrauen in Ihre Lieferkette aufzubauen.")
    bullets = [
        "Unabhängig, vor Ort und schnell",
        "In Asien ansässig, mit Fokus auf die Realität in den Werken",
        "Über 16 Jahre Felderfahrung, mehr als 500 auditierte Werke",
    ]
    y = PAGE_HEIGHT - 450
    pdf.setFont("Helvetica", 8.5)
    for bullet in bullets:
        pdf.setFillColor(GREEN)
        pdf.circle(46, y + 2, 2.2, fill=1, stroke=0)
        pdf.setFillColor(MUTED)
        pdf.drawString(55, y, bullet)
        y -= 18
    pdf.setFillColor(BLUE)
    pdf.setFont("Helvetica-Bold", 11)
    pdf.drawString(42, y - 6, "Kostenloses Beratungsgespräch vereinbaren")
    draw_paragraph(
        pdf,
        "Besuchen Sie leanovex.com/de/contact und senden Sie uns eine Nachricht. Wir melden uns, um Ihren Beschaffungsbedarf zu besprechen und einen kurzen Termin zu vereinbaren.",
        SMALL,
        42,
        y - 22,
        PAGE_WIDTH - 84,
    )
    pdf.setFillColor(BLUE)
    pdf.setFont("Helvetica-Bold", 11)
    pdf.drawString(42, y - 82, "Möchten Sie mehr erfahren?")
    draw_paragraph(
        pdf,
        "Auf leanovex.com finden Sie eine Übersicht unserer Auditarten und erfahren, was unseren Ansatz auszeichnet.",
        SMALL,
        42,
        y - 98,
        PAGE_WIDTH - 84,
    )
    draw_footer(pdf)
    pdf.save()


if __name__ == "__main__":
    build_pdf()
    print(OUTPUT)
