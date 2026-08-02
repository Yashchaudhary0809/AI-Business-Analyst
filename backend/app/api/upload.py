from fastapi import APIRouter, Depends, File, UploadFile
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.services.upload_service import upload_sales_csv

router = APIRouter(prefix="/upload", tags=["Upload"])


@router.post("/csv")
def upload_csv(file: UploadFile = File(...), db: Session = Depends(get_db)):
    return upload_sales_csv(file, db)