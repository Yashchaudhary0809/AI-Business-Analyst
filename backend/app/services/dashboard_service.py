from decimal import Decimal

from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models.sales import Sale


def get_dashboard_summary(db: Session):
    total_revenue = db.query(func.sum(Sale.revenue)).scalar() or Decimal("0.00")
    total_quantity = db.query(func.sum(Sale.sales_quantity)).scalar() or 0
    total_records = db.query(func.count(Sale.id)).scalar() or 0

    top_product = (
        db.query(
            Sale.product,
            func.sum(Sale.revenue).label("total_revenue"),
        )
        .group_by(Sale.product)
        .order_by(func.sum(Sale.revenue).desc())
        .first()
    )

    top_region = (
        db.query(
            Sale.region,
            func.sum(Sale.revenue).label("total_revenue"),
        )
        .group_by(Sale.region)
        .order_by(func.sum(Sale.revenue).desc())
        .first()
    )

    return {
        "total_revenue": float(total_revenue),
        "total_quantity": total_quantity,
        "total_records": total_records,
        "top_product": top_product.product if top_product else None,
        "top_region": top_region.region if top_region else None,
    }