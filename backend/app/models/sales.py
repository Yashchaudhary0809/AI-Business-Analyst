from datetime import date

from sqlalchemy import Date, Integer, Numeric, String
from sqlalchemy.orm import Mapped, mapped_column

from app.database.database import Base


class Sale(Base):
    __tablename__ = "sales"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True,
    )

    product: Mapped[str] = mapped_column(
        String(100),
        nullable=False,
    )

    region: Mapped[str] = mapped_column(
        String(50),
        nullable=False,
    )

    sales_quantity: Mapped[int] = mapped_column(
        Integer,
        nullable=False,
    )

    revenue: Mapped[float] = mapped_column(
        Numeric(12, 2),
        nullable=False,
    )

    sales_date: Mapped[date] = mapped_column(
        Date,
        nullable=False,
    )

    def __repr__(self) -> str:
        return (
            f"Sale(id={self.id}, "
            f"product='{self.product}', "
            f"region='{self.region}', "
            f"sales_quantity={self.sales_quantity}, "
            f"revenue={self.revenue}, "
            f"sales_date={self.sales_date})"
        )