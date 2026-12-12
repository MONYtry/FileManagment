from fastapi import FastAPI,HTTPException, File, UploadFile
from fastapi.responses import FileResponse
from pathlib import Path
from fastapi.middleware.cors import CORSMiddleware
import shutil
from os import walk

# Erstellung der APP
app = FastAPI()

FILE_DIR = Path("./files")

app.add_middleware(CORSMiddleware,
                   allow_origins=["http://127.0.0.1:5500"],
                   allow_methods=["*"],
                   allow_headers=["*"],
                   allow_credentials=True)

@app.get("/")
def home():
    return {
        "message": "Server online!"
    }



@app.get("/download/{filename}")
def download(filename: str):
    # Erstellt Path
    if FILE_DIR is None:
        print("Falscher Path")
        
    FILE = FILE_DIR / filename

    # Falls die Datei keine Datei ist, abbruch
    if not FILE.is_file():
        return HTTPException(status_code=404,detail="Fail, file wasnt found!")
    
    # Gibt datei zurück
    return FileResponse(
        path=FILE,
        filename=filename,
        media_type="application/txt"
    )

@app.post("/upload")
def upload(file: UploadFile = File(...)):
    if not FILE_DIR.exists():
        print("Kritischer Fehler, der Datein-Odner konnte nicht gefunden werden!")
        print("Fehler wird bereinigt!")
        # Erstellung von Ordner
        Path("./files").mkdir(parents=True, exist_ok=True)
    # Speicher-Ort definieren
    FILE = FILE_DIR / file.filename
    # Read & Write Binarys 
    with open(FILE, "wb") as destination: 
       # Setzt datei
       shutil.copyfileobj(file.file, destination)
    return {"filename": file.filename}
from flask import jsonify
import os
@app.get("/getFiles")
async def getFiles():
    files = []
    for filename in os.listdir(FILE_DIR):
        filepath = os.path.join(FILE_DIR, filename)
        if os.path.isfile(filepath):
            stats = os.stat(filepath)

            files.append({
                "name": filename,
                "size": stats.st_size,
                "created": stats.st_ctime,
                "modified": stats.st_mtime,
                "path": filepath
            })
    
    return {
        "files": files
    }