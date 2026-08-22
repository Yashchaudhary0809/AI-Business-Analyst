from fastapi import APIRouter, Depends
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.services.report_service import generate_excel_report
from app.services.pdf_services import generate_pdf_report


router = APIRouter(
    prefix="/reports",
    tags=["Reports"],
)


@router.get("/excel")
def export_excel(db: Session = Depends(get_db)):
    output = generate_excel_report(db)

    return StreamingResponse(
        output,
        media_type=(
            "application/vnd.openxmlformats-officedocument."
            "spreadsheetml.sheet"
        ),
        headers={
            "Content-Disposition": (
                "attachment; filename=business_analytics.xlsx"
            )
        },
    )

@router.get("/pdf")
def export_pdf(db: Session = Depends(get_db)):
    output = generate_pdf_report(db)

    return StreamingResponse(
        output,
        media_type="application/pdf",
        headers={
            "Content-Disposition": (
                "attachment; filename=business_analytics.pdf"
            )
        },
    )