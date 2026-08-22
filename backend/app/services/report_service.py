from io import BytesIO

from openpyxl import Workbook
from openpyxl.styles import Font
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models.sales import Sale


def generate_excel_report(db: Session):
    workbook = Workbook()

    # -----------------------------
    # Revenue by Region
    # -----------------------------
    region_sheet = workbook.active
    region_sheet.title = "Revenue by Region"

    region_sheet.append(["Region", "Revenue"])

    region_rows = (
        db.query(
            Sale.region,
            func.sum(Sale.revenue).label("revenue"),
        )
        .group_by(Sale.region)
        .order_by(func.sum(Sale.revenue).desc())
        .all()
    )

    for region, revenue in region_rows:
        region_sheet.append([region, float(revenue)])

    # -----------------------------
    # Revenue by Product
    # -----------------------------
    product_sheet = workbook.create_sheet("Revenue by Product")

    product_sheet.append(["Product", "Revenue"])

    product_rows = (
        db.query(
            Sale.product,
            func.sum(Sale.revenue).label("revenue"),
        )
        .group_by(Sale.product)
        .order_by(func.sum(Sale.revenue).desc())
        .all()
    )

    for product, revenue in product_rows:
        product_sheet.append([product, float(revenue)])

    # -----------------------------
    # Monthly Revenue
    # -----------------------------
    monthly_sheet = workbook.create_sheet("Monthly Revenue")

    monthly_sheet.append(["Month", "Revenue"])

    month_expr = func.to_char(
        Sale.sales_date,
        "YYYY-MM",
    ).label("month")

    monthly_rows = (
        db.query(
            month_expr,
            func.sum(Sale.revenue).label("revenue"),
        )
        .group_by(month_expr)
        .order_by(month_expr.asc())
        .all()
    )

    for month, revenue in monthly_rows:
        monthly_sheet.append([month, float(revenue)])

    # -----------------------------
    # Raw Sales Data
    # -----------------------------
    sales_sheet = workbook.create_sheet("Sales Data")

    sales_sheet.append(
        [
            "ID",
            "Product",
            "Region",
            "Sales Quantity",
            "Revenue",
            "Sales Date",
        ]
    )

    sales_rows = (
        db.query(Sale)
        .order_by(Sale.sales_date.asc())
        .all()
    )

    for sale in sales_rows:
        sales_sheet.append(
            [
                sale.id,
                sale.product,
                sale.region,
                sale.sales_quantity,
                float(sale.revenue),
                sale.sales_date,
            ]
        )

    # -----------------------------
    # Styling
    # -----------------------------
    for sheet in workbook.worksheets:
        for cell in sheet[1]:
            cell.font = Font(bold=True)

        for column in sheet.columns:
            max_length = 0

            for cell in column:
                if cell.value is not None:
                    max_length = max(
                        max_length,
                        len(str(cell.value)),
                    )

            sheet.column_dimensions[
                column[0].column_letter
            ].width = min(max_length + 2, 40)

    # -----------------------------
    # Return Excel file
    # -----------------------------
    output = BytesIO()
    workbook.save(output)
    output.seek(0)

    return output