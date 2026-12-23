from fastapi import FastAPI,HTTPException, File, UploadFile
from fastapi.responses import FileResponse
from pathlib import Path
from fastapi.middleware.cors import CORSMiddleware
import shutil
import os
from backend.database import registerUser, loginUsr

# Erstellung der APP
app = FastAPI()

FILE_DIR = Path(__file__).resolve().parent.parent / "files"
FILE_DIR.mkdir(parents=True, exist_ok=True)

CURRENT_DIR = FILE_DIR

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
    global CURRENT_DIR
    
    # Erstellt Path
    if filename is None:
        return

    safeCopie = CURRENT_DIR / filename
    if checkIfAllowed(safeCopie) is False:
        raise HTTPException(status_code=403, detail="Forbidden")
    
    FILE = safeCopie

    # Falls die Datei keine Datei ist, abbruch
    if not FILE.is_file():
        raise HTTPException(status_code=404,detail="Fail, file wasnt found!")
    
    # Gibt datei zurück
    return FileResponse(path=FILE, filename=filename)

@app.post("/upload")
def upload(file: UploadFile = File(...)):
    
    
    global CURRENT_DIR
    
    if not CURRENT_DIR.exists():
        print("Kritischer Fehler, der Datein-Odner konnte nicht gefunden werden!")
        print("Fehler wird bereinigt!")
        # Erstellung des Ordners
        Path(CURRENT_DIR).mkdir(parents=True, exist_ok=True)

    # Speicher-Ort definieren
    safeCopie = CURRENT_DIR / file.filename

    if checkIfAllowed(safeCopie) is False:
        raise HTTPException(status_code=403, detail="Forbidden")
    FILE = safeCopie

    # Read & Write Binarys 
    with open(FILE, "wb") as destination: 
       # Setzt Datei
       shutil.copyfileobj(file.file, destination)
    return {"filename": file.filename}


@app.get("/getFiles")
async def getFiles():
    global CURRENT_DIR

    if checkIfAllowed(CURRENT_DIR) is False:
        raise HTTPException(status_code=403, detail="Forbidden")
    
    files = []
    # Geht durch alle Datein in dem Path
    for filename in os.listdir(CURRENT_DIR):
        # Erstellt Path für die Datei
        # Normaler-Path + DateiName
        filepath = os.path.join(CURRENT_DIR, filename)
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

    folders = []
    # Geht durch alle Einträge in dem Directory
    for folderName in os.listdir(CURRENT_DIR):
        # Erstellt Path
        folderPath = os.path.join(CURRENT_DIR, folderName)
        # Falls der erstellte Path ein Ordner ist
        if os.path.isdir(folderPath):
            folders.append({
                "name": folderName,
                "path": folderPath
            })
    return {
        "files": files,
        "folders": folders}

@app.delete("/delete/{file}")
async def deleteFile(file: str):
    global CURRENT_DIR
    if file is None:
        return
    # Erstellt Path (simpler String)
    safeCopie = CURRENT_DIR / file
    if checkIfAllowed(safeCopie) is False:
        raise HTTPException(status_code=403, detail="Forbidden")
    FILE = safeCopie

    # Falls die Datei nicht gefunden werden konnte, abbruch
    if not os.path.isfile(FILE):
        raise HTTPException(status_code=404,detail="Datei konnte nicht gefunden werden!")
    
    print(f"Datei {FILE} wird gelöscht")
    os.remove(FILE)
    return {"status": "200"}

@app.post("/newFolder/{foldername}")
async def createFolder(foldername: str):
    if foldername is None:
        return {"message": "No foldername was given"}
    
    global CURRENT_DIR
    
    safeCopie = CURRENT_DIR / foldername
    if checkIfAllowed(safeCopie) is False:
        raise HTTPException(status_code=403, detail="Forbidden")
    
    FILE = safeCopie
    if FILE.exists():
        return {"message": "Folder already exists!"}
    FILE.mkdir(parents=True,exist_ok=True)

    return {"message": "Folder was created successfully!"}


@app.delete("/deleteFolder/{foldername}")
async def deleteFolder(foldername: str):
    if foldername is None:
        return 
        {
            "message": "No foldername was given",
            "status_code": "404"
        }

    global CURRENT_DIR
    safeCopie = CURRENT_DIR / foldername
    if checkIfAllowed(safeCopie) is False:
        return {
            "message": "You cannot delete this folder",
            "status_code": "403"
        }
    
    if safeCopie.exists() and safeCopie.is_dir():
        # Entfernt Ordner samt Inhalt
        shutil.rmtree(safeCopie)
        print(f"{safeCopie} wurde erfolgreich gelöscht!")
        return{
            "message": "You've successfully deleted " + foldername,
            "status_code": "202"
        }
    else:
        print("Der angebene Path: " + foldername + " konnte nicht gefunden werden")
    return {
        "message": "No foldername was found",
        "status_code": "404"
    }

@app.get("/goTo/{directory}")
async def goIntoDirectory(directory: str):    
    if directory is None:
        return
    
    global CURRENT_DIR
    if not CURRENT_DIR.is_dir():
        raise HTTPException(status_code=404, detail="Current Directory wasn't found")
    
    # Sicherheits-Kopie 
    target_DIR = CURRENT_DIR / directory
    if not target_DIR.is_dir():
        return
    if checkIfAllowed(target_DIR) is False:
        raise HTTPException(status_code=403, detail="Forbidden")
    
    CURRENT_DIR = target_DIR

    files = []

    for filename in os.listdir(CURRENT_DIR):
        filepath = os.path.join(CURRENT_DIR, filename)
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

@app.get("/goBack")
def goBack():
    global CURRENT_DIR

    if checkIfAllowed(CURRENT_DIR.parent) is False:
        raise HTTPException(status_code=403, detail="Forbidden")
    
    CURRENT_DIR = CURRENT_DIR.parent
    return CURRENT_DIR

@app.get("/currentDirectory")
async def getDirectory():
    return {"path": str(CURRENT_DIR)}


def checkIfAllowed(targetFolder: Path):
    if targetFolder is None:
        return False
    
    ROOT_DIR_RESOLVED = FILE_DIR.resolve()
    targetFolder_resolved = targetFolder.resolve()

    if targetFolder_resolved.is_relative_to(ROOT_DIR_RESOLVED):
        print("Zugriff erlaubt")
    else:
        print("Keine Berechtigung")
        return False

@app.post("/registerU={username}P={password}")
async def register(username: str, password: str):
    if username == "" or password == "":
        return {"message": "Forbidden method"}
    result = registerUser(username,password)
    if result == False:
        return {"message": "user already exists!"}
    
@app.post("/loginU={username}P={password}")
async def login(username: str, password: str):
    if password == "" or password == "":
        return {"message": "Forbidden method"}
    
    result = loginUsr(username, password)
    if result is False:
        return {"message": "Invalid Credentials"}