from datetime import date

from decimal import Decimal
from pydantic import BaseModel, ConfigDict


class SaleCreate(BaseModel):
    product: str
    region: str
    sales_quantity: int
    revenue: Decimal
    sales_date: date


class SaleResponse(BaseModel):
    id: int
    product: str
    region: str
    sales_quantity: int
    revenue: Decimal
    sales_date: date

    model_config = ConfigDict(from_attributes=True)