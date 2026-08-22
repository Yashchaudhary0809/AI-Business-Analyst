from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models.sales import Sale


def get_analytics_data(db: Session):
    revenue_by_region_rows = (
        db.query(
            Sale.region,
            func.sum(Sale.revenue).label("revenue"),
        )
        .group_by(Sale.region)
        .all()
    )

    revenue_by_region = [
        {
            "region": row.region,
            "revenue": float(row.revenue),
        }
        for row in revenue_by_region_rows
    ]

    product_distribution_rows = (
        db.query(
            Sale.product,
            func.sum(Sale.revenue).label("revenue"),
        )
        .group_by(Sale.product)
        .all()
    )

    product_distribution = [
        {
            "product": row.product,
            "revenue": float(row.revenue),
        }
        for row in product_distribution_rows
    ]

    month_expr = func.to_char(
        Sale.sales_date,
        "YYYY-MM",
    ).label("month")

    monthly_revenue_rows = (
        db.query(
            month_expr,
            func.sum(Sale.revenue).label("revenue"),
        )
        .group_by(month_expr)
        .order_by(month_expr.asc())
        .all()
    )

    monthly_revenue = [
        {
            "month": row.month,
            "revenue": float(row.revenue),
        }
        for row in monthly_revenue_rows
    ]

    return {
        "revenue_by_region": revenue_by_region,
        "product_distribution": product_distribution,
        "monthly_revenue": monthly_revenue,
    }