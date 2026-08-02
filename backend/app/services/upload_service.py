from datetime import datetime
from io import StringIO

import pandas as pd
from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.models.sales import Sale

REQUIRED_COLUMNS = [
    "product",
    "region",
    "sales_quantity",
    "revenue",
    "sales_date",
]


def upload_sales_csv(file, db: Session):
    try:
        contents = file.file.read().decode("utf-8")
        df = pd.read_csv(StringIO(contents))

        missing_columns = [
            col for col in REQUIRED_COLUMNS if col not in df.columns
        ]

        if missing_columns:
            raise HTTPException(
                status_code=400,
                detail=f"Missing required columns: {', '.join(missing_columns)}",
            )

        records = []

        for _, row in df.iterrows():
            records.append(
                Sale(
                    product=row["product"],
                    region=row["region"],
                    sales_quantity=int(row["sales_quantity"]),
                    revenue=row["revenue"],
                    sales_date=datetime.strptime(
                        str(row["sales_date"]),
                        "%Y-%m-%d",
                    ).date(),
                )
            )

        db.add_all(records)
        db.commit()

        return {
            "message": "CSV uploaded successfully",
            "records_inserted": len(records),
        }

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))