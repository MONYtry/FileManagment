from fastapi import FastAPI,HTTPException, File, UploadFile
from fastapi.responses import FileResponse
from pathlib import Path
from fastapi.middleware.cors import CORSMiddleware
import shutil
import os


# Erstellung der APP
app = FastAPI()

FILE_DIR = Path(__file__).resolve().parent.parent / "files"
FILE_DIR.mkdir(parents=True, exist_ok=True)

app.add_middleware(CORSMiddleware,
                   allow_origins=["http://127.0.0.1:5500"],
                   allow_methods=["*"],
                   allow_headers=["*"],
                   allow_credentials=True)

@app.get("/")
def home():
    return {"message": "API erreichbar!"}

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
        filename=filename
        )

@app.post("/upload")
def upload(file: UploadFile = File(...)):
    if not FILE_DIR.exists():
        print("Kritischer Fehler, der Datein-Odner konnte nicht gefunden werden!")
        print("Fehler wird bereinigt!")
        # Erstellung des Ordners
        Path(FILE_DIR).mkdir(parents=True, exist_ok=True)

    # Speicher-Ort definieren
    FILE = FILE_DIR / file.filename
    # Read & Write Binarys 
    with open(FILE, "wb") as destination: 
       # Setzt Datei
       shutil.copyfileobj(file.file, destination)
    return {"filename": file.filename}


@app.get("/getFiles")
async def getFiles():
    files = []
    # Geht durch alle Datein in dem Path
    for filename in os.listdir(FILE_DIR):
        # Erstellt Path für die Datei
        # Normaler-Path + DateiName
        filepath = os.path.join(FILE_DIR, filename)
        # Überprüft ob Path eine Datei ist
        if os.path.isfile(filepath):
            # Holt sich die Statistiken über diese Datei
            stats = os.stat(filepath)

            files.append({
                "name": filename,
                "size": stats.st_size,
                "created": stats.st_ctime,
                "modified": stats.st_mtime,
                "path": filepath
            })
    
    return {"files": files}

@app.delete("/delete/{file}")
async def deleteFile(file: str):
    if file is None:
        return
    # Erstellt Path (simpler String)
    FILE = FILE_DIR / file
    # Falls die Datei nicht gefunden werden konnte, abbruch
    if os.path.isfile(FILE) is None:
        raise HTTPException(status_code=404,detail="Datei konnte nicht gefunden werden!")
    
    print(f"Datei {FILE} wird gelöscht")
    os.remove(FILE)
    return {"status": "200"}
    
    