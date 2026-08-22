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
        # ---------------------------------------
        # 1. Read CSV
        # ---------------------------------------
        contents = file.file.read().decode("utf-8")
        df = pd.read_csv(StringIO(contents))

        # ---------------------------------------
        # 2. Validate required columns
        # ---------------------------------------
        missing_columns = [
            col for col in REQUIRED_COLUMNS
            if col not in df.columns
        ]

        if missing_columns:
            raise HTTPException(
                status_code=400,
                detail=(
                    f"Missing required columns: "
                    f"{', '.join(missing_columns)}"
                ),
            )

        if df.empty:
            raise HTTPException(
                status_code=400,
                detail="CSV file is empty.",
            )

        # ---------------------------------------
        # 3. Create fingerprints for existing data
        # ---------------------------------------
        existing_sales = db.query(Sale).all()

        existing_fingerprints = {
            (
                sale.product,
                sale.region,
                sale.sales_quantity,
                float(sale.revenue),
                sale.sales_date,
            )
            for sale in existing_sales
        }

        # ---------------------------------------
        # 4. Process CSV records
        # ---------------------------------------
        records = []
        seen_in_csv = set()

        duplicates_skipped = 0
        invalid_rows = 0

        for _, row in df.iterrows():
            try:
                product = str(row["product"]).strip()
                region = str(row["region"]).strip()
                sales_quantity = int(row["sales_quantity"])
                revenue = float(row["revenue"])
                sales_date = datetime.strptime(
                    str(row["sales_date"]),
                    "%Y-%m-%d",
                ).date()

                fingerprint = (
                    product,
                    region,
                    sales_quantity,
                    revenue,
                    sales_date,
                )

                # ---------------------------------------
                # Duplicate already present in database
                # ---------------------------------------
                if fingerprint in existing_fingerprints:
                    duplicates_skipped += 1
                    continue

                # ---------------------------------------
                # Duplicate appearing twice in same CSV
                # ---------------------------------------
                if fingerprint in seen_in_csv:
                    duplicates_skipped += 1
                    continue

                seen_in_csv.add(fingerprint)

                records.append(
                    Sale(
                        product=product,
                        region=region,
                        sales_quantity=sales_quantity,
                        revenue=revenue,
                        sales_date=sales_date,
                    )
                )

            except (ValueError, TypeError):
                invalid_rows += 1

        # ---------------------------------------
        # 5. Insert only new records
        # ---------------------------------------
        if records:
            db.add_all(records)
            db.commit()

        # ---------------------------------------
        # 6. Return useful upload statistics
        # ---------------------------------------
        return {
            "message": "CSV processed successfully",
            "records_processed": len(df),
            "records_inserted": len(records),
            "duplicates_skipped": duplicates_skipped,
            "invalid_rows": invalid_rows,
        }

    except HTTPException:
        # Preserve intentional 400 errors
        db.rollback()
        raise

    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail=str(e),
        )