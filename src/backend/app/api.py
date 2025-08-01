rom fastapi import APIRouter, UploadFile, File, Form
import os
import shutil
from app.services.ingest import ingest_codebase
from app.services.query import query_codebase

router = APIRouter()

UPLOAD_FOLDER = "temp_code/"

@router.post("/upload")
async def upload_repo(file: UploadFile = File(...)):
    os.makedirs(UPLOAD_FOLDER, exist_ok=True)
    file_path = os.path.join(UPLOAD_FOLDER, file.filename)

    with open(file_path, "wb") as f:
        shutil.copyfileobj(file.file, f)

    # Unzip if needed
    if file.filename.endswith(".zip"):
        import zipfile
        with zipfile.ZipFile(file_path, 'r') as zip_ref:
            zip_ref.extractall(UPLOAD_FOLDER)
        extracted_path = os.path.join(UPLOAD_FOLDER, file.filename.replace(".zip", ""))
    else:
        extracted_path = file_path

    ingest_codebase(extracted_path)
    return {"message": "Codebase uploaded and ingested successfully."}


@router.get("/query")
async def query_code(q: str = Form(...)):
    return query_codebase(q)
