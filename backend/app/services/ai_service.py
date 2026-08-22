from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models.sales import Sale


def get_ai_insights(db: Session):
    total_revenue = db.query(func.sum(Sale.revenue)).scalar() or 0
    total_quantity = db.query(func.sum(Sale.sales_quantity)).scalar() or 0
    total_records = db.query(func.count(Sale.id)).scalar() or 0

    top_region_row = (
        db.query(
            Sale.region,
            func.sum(Sale.revenue).label("revenue")
        )
        .group_by(Sale.region)
        .order_by(func.sum(Sale.revenue).desc())
        .first()
    )

    top_region = top_region_row[0] if top_region_row else "N/A"

    top_product_row = (
        db.query(
            Sale.product,
            func.sum(Sale.revenue).label("revenue")
        )
        .group_by(Sale.product)
        .order_by(func.sum(Sale.revenue).desc())
        .first()
    )

    top_product = top_product_row[0] if top_product_row else "N/A"

    average_revenue = (
        total_revenue / total_records
        if total_records
        else 0
    )

    insights = [
        f"Total revenue is ₹{total_revenue:,.2f}.",
        f"{top_region} region generated the highest revenue.",
        f"{top_product} is the best-performing product.",
        f"Total quantity sold is {total_quantity}.",
        f"Average revenue per sale is ₹{average_revenue:,.2f}.",
        f"Recommendation: Increase inventory allocation for {top_region} region."
    ]

    return {
        "insights": insights
    }

def ask_your_data(question: str, db: Session):
    """
    Process natural-language business questions
    using the existing PostgreSQL sales data.
    """

    question = question.lower().strip()

    # ---------------------------------------
    # Total Revenue
    # ---------------------------------------
    if "total revenue" in question or "revenue" in question and "total" in question:
        total_revenue = (
            db.query(func.sum(Sale.revenue)).scalar() or 0
        )

        return {
            "question": question,
            "answer": f"Total revenue is ₹{total_revenue:,.2f}."
        }

    # ---------------------------------------
    # Total Quantity
    # ---------------------------------------
    if (
        "total quantity" in question
        or "quantity sold" in question
        or "units sold" in question
    ):
        total_quantity = (
            db.query(func.sum(Sale.sales_quantity)).scalar() or 0
        )

        return {
            "question": question,
            "answer": f"Total quantity sold is {total_quantity} units."
        }

    # ---------------------------------------
    # Total Records
    # ---------------------------------------
    if (
        "total records" in question
        or "number of records" in question
        or "how many sales" in question
    ):
        total_records = (
            db.query(func.count(Sale.id)).scalar() or 0
        )

        return {
            "question": question,
            "answer": f"There are {total_records} sales records."
        }

    # ---------------------------------------
    # Top Region
    # ---------------------------------------
    if (
        "best region" in question
        or "top region" in question
        or "highest revenue region" in question
        or "region generated the most" in question
        or "which region has the highest revenue" in question
        or "which region has the most revenue" in question
        or "region has the highest revenue" in question
    ):
        row = (
            db.query(
                Sale.region,
                func.sum(Sale.revenue).label("revenue")
            )
            .group_by(Sale.region)
            .order_by(func.sum(Sale.revenue).desc())
            .first()
        )

        if row:
            return {
                "question": question,
                "answer": (
                    f"{row[0]} is the top-performing region "
                    f"with revenue of ₹{row[1]:,.2f}."
                )
            }

        return {
            "question": question,
            "answer": "No regional sales data is available."
        }

    # ---------------------------------------
    # Top Product
    # ---------------------------------------
    if (
        "best product" in question
        or "top product" in question
        or "best-selling product" in question
        or "best performing product" in question
    ):
        row = (
            db.query(
                Sale.product,
                func.sum(Sale.revenue).label("revenue")
            )
            .group_by(Sale.product)
            .order_by(func.sum(Sale.revenue).desc())
            .first()
        )

        if row:
            return {
                "question": question,
                "answer": (
                    f"{row[0]} is the top-performing product "
                    f"with revenue of ₹{row[1]:,.2f}."
                )
            }

        return {
            "question": question,
            "answer": "No product sales data is available."
        }

    # ---------------------------------------
    # Average Revenue
    # ---------------------------------------
    if (
        "average revenue" in question
        or "average sale" in question
        or "average sales" in question
    ):
        total_revenue = (
            db.query(func.sum(Sale.revenue)).scalar() or 0
        )

        total_records = (
            db.query(func.count(Sale.id)).scalar() or 0
        )

        average_revenue = (
            total_revenue / total_records
            if total_records > 0
            else 0
        )

        return {
            "question": question,
            "answer": (
                f"Average revenue per sale is "
                f"₹{average_revenue:,.2f}."
            )
        }

    # ---------------------------------------
    # Revenue by Region
    # ---------------------------------------
    if "revenue by region" in question or "region revenue" in question:
        rows = (
            db.query(
                Sale.region,
                func.sum(Sale.revenue).label("revenue")
            )
            .group_by(Sale.region)
            .order_by(func.sum(Sale.revenue).desc())
            .all()
        )

        if rows:
            result = ", ".join(
                f"{region}: ₹{revenue:,.2f}"
                for region, revenue in rows
            )

            return {
                "question": question,
                "answer": f"Revenue by region: {result}."
            }

        return {
            "question": question,
            "answer": "No regional revenue data is available."
        }

    # ---------------------------------------
    # Revenue by Product
    # ---------------------------------------
    if (
        "revenue by product" in question
        or "product revenue" in question
    ):
        rows = (
            db.query(
                Sale.product,
                func.sum(Sale.revenue).label("revenue")
            )
            .group_by(Sale.product)
            .order_by(func.sum(Sale.revenue).desc())
            .all()
        )

        if rows:
            result = ", ".join(
                f"{product}: ₹{revenue:,.2f}"
                for product, revenue in rows
            )

            return {
                "question": question,
                "answer": f"Revenue by product: {result}."
            }

        return {
            "question": question,
            "answer": "No product revenue data is available."
        }

    # ---------------------------------------
    # Unknown Question
    # ---------------------------------------
    return {
        "question": question,
        "answer": (
            "I couldn't understand that question. "
            "Try asking about total revenue, total quantity, "
            "top product, top region, average revenue, "
            "revenue by region, or revenue by product."
        )
    }