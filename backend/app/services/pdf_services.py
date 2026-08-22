from io import BytesIO

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
)

from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models.sales import Sale


def generate_pdf_report(db: Session):
    output = BytesIO()

    document = SimpleDocTemplate(
        output,
        pagesize=A4,
        rightMargin=40,
        leftMargin=40,
        topMargin=40,
        bottomMargin=40,
    )

    styles = getSampleStyleSheet()

    title_style = styles["Title"]
    heading_style = styles["Heading2"]
    body_style = styles["BodyText"]

    story = []

    # -----------------------------
    # Title
    # -----------------------------

    story.append(
        Paragraph(
            "AI Business Analyst",
            title_style,
        )
    )

    story.append(
        Paragraph(
            "Executive Business Analytics Report",
            heading_style,
        )
    )

    story.append(Spacer(1, 20))

    # -----------------------------
    # KPI calculations
    # -----------------------------

    total_revenue = (
        db.query(func.sum(Sale.revenue)).scalar() or 0
    )

    total_quantity = (
        db.query(func.sum(Sale.sales_quantity)).scalar() or 0
    )

    total_records = (
        db.query(func.count(Sale.id)).scalar() or 0
    )

    top_region_row = (
        db.query(
            Sale.region,
            func.sum(Sale.revenue).label("revenue"),
        )
        .group_by(Sale.region)
        .order_by(func.sum(Sale.revenue).desc())
        .first()
    )

    top_product_row = (
        db.query(
            Sale.product,
            func.sum(Sale.revenue).label("revenue"),
        )
        .group_by(Sale.product)
        .order_by(func.sum(Sale.revenue).desc())
        .first()
    )

    top_region = (
        top_region_row[0]
        if top_region_row
        else "N/A"
    )

    top_product = (
        top_product_row[0]
        if top_product_row
        else "N/A"
    )

    # -----------------------------
    # KPI table
    # -----------------------------

    kpi_data = [
        ["Metric", "Value"],
        ["Total Revenue", f"₹{total_revenue:,.2f}"],
        ["Total Quantity", f"{total_quantity:,}"],
        ["Total Records", f"{total_records:,}"],
        ["Top Product", top_product],
        ["Top Region", top_region],
    ]

    kpi_table = Table(
        kpi_data,
        colWidths=[2.5 * inch, 3.5 * inch],
    )

    kpi_table.setStyle(
        TableStyle(
            [
                (
                    "BACKGROUND",
                    (0, 0),
                    (-1, 0),
                    colors.HexColor("#2563EB"),
                ),
                (
                    "TEXTCOLOR",
                    (0, 0),
                    (-1, 0),
                    colors.white,
                ),
                (
                    "FONTNAME",
                    (0, 0),
                    (-1, 0),
                    "Helvetica-Bold",
                ),
                (
                    "GRID",
                    (0, 0),
                    (-1, -1),
                    0.5,
                    colors.grey,
                ),
                (
                    "PADDING",
                    (0, 0),
                    (-1, -1),
                    8,
                ),
            ]
        )
    )

    story.append(kpi_table)
    story.append(Spacer(1, 25))

    # -----------------------------
    # Revenue by Region
    # -----------------------------

    story.append(
        Paragraph(
            "Revenue by Region",
            heading_style,
        )
    )

    region_rows = (
        db.query(
            Sale.region,
            func.sum(Sale.revenue).label("revenue"),
        )
        .group_by(Sale.region)
        .order_by(func.sum(Sale.revenue).desc())
        .all()
    )

    region_data = [["Region", "Revenue"]]

    for region, revenue in region_rows:
        region_data.append(
            [region, f"₹{float(revenue):,.2f}"]
        )

    region_table = Table(
        region_data,
        colWidths=[2.5 * inch, 3.5 * inch],
    )

    region_table.setStyle(
        TableStyle(
            [
                (
                    "BACKGROUND",
                    (0, 0),
                    (-1, 0),
                    colors.HexColor("#16A34A"),
                ),
                (
                    "TEXTCOLOR",
                    (0, 0),
                    (-1, 0),
                    colors.white,
                ),
                (
                    "FONTNAME",
                    (0, 0),
                    (-1, 0),
                    "Helvetica-Bold",
                ),
                (
                    "GRID",
                    (0, 0),
                    (-1, -1),
                    0.5,
                    colors.grey,
                ),
                (
                    "PADDING",
                    (0, 0),
                    (-1, -1),
                    8,
                ),
            ]
        )
    )

    story.append(region_table)
    story.append(Spacer(1, 25))

    # -----------------------------
    # Revenue by Product
    # -----------------------------

    story.append(
        Paragraph(
            "Revenue by Product",
            heading_style,
        )
    )

    product_rows = (
        db.query(
            Sale.product,
            func.sum(Sale.revenue).label("revenue"),
        )
        .group_by(Sale.product)
        .order_by(func.sum(Sale.revenue).desc())
        .all()
    )

    product_data = [["Product", "Revenue"]]

    for product, revenue in product_rows:
        product_data.append(
            [product, f"₹{float(revenue):,.2f}"]
        )

    product_table = Table(
        product_data,
        colWidths=[2.5 * inch, 3.5 * inch],
    )

    product_table.setStyle(
        TableStyle(
            [
                (
                    "BACKGROUND",
                    (0, 0),
                    (-1, 0),
                    colors.HexColor("#7C3AED"),
                ),
                (
                    "TEXTCOLOR",
                    (0, 0),
                    (-1, 0),
                    colors.white,
                ),
                (
                    "FONTNAME",
                    (0, 0),
                    (-1, 0),
                    "Helvetica-Bold",
                ),
                (
                    "GRID",
                    (0, 0),
                    (-1, -1),
                    0.5,
                    colors.grey,
                ),
                (
                    "PADDING",
                    (0, 0),
                    (-1, -1),
                    8,
                ),
            ]
        )
    )

    story.append(product_table)

    # -----------------------------
    # Build PDF
    # -----------------------------

    document.build(story)

    output.seek(0)

    return output