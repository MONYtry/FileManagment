import { api, getAllFiles, errorParagraph } from "./config.js";
import { deleteFile } from "./delete.js";
import { downloadFile } from "./download.js";
export var dataIsOk: boolean;
export let settingsMenu: HTMLDivElement;

displayAllFiles();
loadEvents();

export async function displayAllFiles()
{
    if (errorParagraph == null)
        return;
    try 
    {
        const response = await fetch(api + getAllFiles);
        if (!response.ok)
        {
            console.log("Fehler beim Fetchen!");
            return;
        }
        
        const result = await response.json();
        const list = document.getElementById("list-files");
        if (list == null)
            return;
        
        const resultLength = result["files"].length;
        if (resultLength == 0)
        {
            errorParagraph.textContent = "Ziemlich leer hier...";
            return;
        }

        // Geht durch alle Datein, erstellt Element
        for (var i = 0; i < resultLength; i++)
        {
            // Hilfs-Variablen
            const currentFileName = result["files"][i]["name"];
            const fileType = currentFileName.split(".").pop().toLowerCase();

            var card = document.createElement("div");
            card.className = "card";

            const settingsMenu = createSettingsMenu(currentFileName);
            
            var lastModifiedDate = document.createElement("p");
            let date = new Date(result["files"][i]["modified"] * 1000)
            lastModifiedDate.textContent = date.toLocaleString("de-DE");

            var name = document.createElement("p");
            name.textContent = currentFileName;
            
            var icon = document.createElement("img");
            icon.className = "file-icon";
            
            // Holt sich den FileTyp anhand des Wortes nach dem Punk
            if (fileType == "png")
                icon.src = "/images/images.jpg";
            else if (fileType == "txt")
                icon.src = "/images/textFile.png";
            else 
                icon.src = "/images/fileNotFoundIcon.jpg"
            var sizeText = document.createElement("p");
            var fileSize = result["files"][i]["size"] / 1000;

            // Verantwortlich für das Anzeigen und berechnen für die Größe der Datei
            const fileResponse = calculateFileType(fileSize);
            sizeText.textContent = fileResponse.size + fileResponse.unit;
            
            var button = document.createElement("button")
            button.textContent = "⚙️";
            button.addEventListener("click", () =>{
                settingsMenu.style.display = settingsMenu.style.display == "none" ? "block" : "none"; 
            })

            card.appendChild(icon);
            card.appendChild(name);
            card.appendChild(sizeText);
            card.appendChild(lastModifiedDate);
            card.appendChild(button);
            card.appendChild(settingsMenu);
            
            list.appendChild(card);
            dataIsOk = true;
        }
    
        console.log(result);
    }
    catch (error)
    {
        console.error("Fetch-Error:",error);
        dataIsOk = false;
        errorParagraph.innerHTML = `Datein konnten nicht geladen werden! <br> Bitte versuche es später erneut!`;
    }
}

function calculateFileType(size: number)
{
    let unit = "byte";
    if (size <= 1000)
        unit = "kb";
    else if (size >= 1000) {
        unit = "mb";
        size = size / 1000;
    }
    else if (size >= 100000) {
        unit = "gb";
        size = size / 1000;
    }
    else {
        unit = "tb";
        size = size / 1000
    }

    return {
        size: size.toFixed(2),
        unit: unit
    };
}

function createSettingsMenu(fileName: string)
{
    settingsMenu = document.createElement("div");
    settingsMenu.style.display = "none"; // Versteck das Menü
    settingsMenu.className = "settingsMenu";

    var deleteButton = document.createElement("button");
    deleteButton.textContent = "Löschen";
    // Nutzung der Arrow Function
    // Es wird genutzt um Code nicht direkt auszuführen
    deleteButton.onclick = () => deleteFile(fileName);

    var downloadButton = document.createElement("button");
    downloadButton.textContent = "Herunterladen";
    downloadButton.onclick = () => downloadFile(fileName);

    var title = document.createElement("h2");
    title.textContent = "Aktions-Menü";

    var description = document.createElement("p");
    description.textContent =  "Aktuelle Datei: " + fileName; 

    var closeButton = document.createElement("button");
    closeButton.textContent = "❌";
    closeButton.addEventListener("click", () => {
        settingsMenu.style.display = settingsMenu.style.display ==  "none" ? "block" : "none";
    })
    
    settingsMenu.appendChild(title);
    settingsMenu.appendChild(description);
    settingsMenu.appendChild(closeButton);
    settingsMenu.appendChild(deleteButton);
    settingsMenu.appendChild(downloadButton);

    return settingsMenu;
}

function loadEvents()
{
    const loadFileButton = document.getElementById("loadFiles");
    if (loadFileButton == null)
    {
        console.error("Button konnte nicht gefunden werden!");
        return;
    }
    loadFileButton.addEventListener("click", displayAllFiles);
}