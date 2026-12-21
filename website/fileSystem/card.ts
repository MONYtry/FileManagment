import { deleteFile } from "./delete.js";
import { downloadFile } from "./download.js";
export let settingsMenu: HTMLDivElement;

//////////////////////////
//                      //
//  CREATED FOR BETTER  //
//     MODULARIZATION   //
//                      //
//////////////////////////

interface fileData {
    name: string;
    size: number;
    sizeUnit: string;
    modified: number;
    created: number;
    path: string;
}

interface FileResult {
    files: fileData[];
    folders: fileData[];
}

export function createCard(rawFileName: string, 
    result: FileResult, 
    i: number, 
    parentElement: HTMLElement) 
{

    var card = document.createElement("div");
    card.className = "card";

    const settingsMenu = createSettingsMenu(rawFileName);

    var lastModifiedDateText = document.createElement("p");
    let date = new Date(result.files[i].modified * 1000);
    lastModifiedDateText.textContent = date.toLocaleString("de-DE");

    var name = document.createElement("p");
    name.textContent = rawFileName;

    var icon = document.createElement("img");
    icon.className = "file-icon";

    // Setzt das Icon des Datei-Elements
    getFileIcon(rawFileName, icon);

    var sizeText = document.createElement("p");
    var fileSize = result.files[i].size / 1000;
    
    const fileResponse = calculateFileType(fileSize); // Verantwortlich für das berechnen für die Größe der Datei
    sizeText.textContent = fileResponse.size + fileResponse.unit;

    var button = document.createElement("button")
    button.textContent = "⚙️";
    button.addEventListener("click", () => {
        settingsMenu.style.display = settingsMenu.style.display == "none" ? "block" : "none"; // Nutzung von simplem Ternary-Operator
    })

    card.appendChild(icon);
    card.appendChild(name);
    card.appendChild(sizeText);
    card.appendChild(lastModifiedDateText);
    card.appendChild(button);
    card.appendChild(settingsMenu);

    parentElement.appendChild(card);
}

function createSettingsMenu(fileName: string) {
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
    description.textContent = "Aktuelle Datei: " + fileName;

    var closeButton = document.createElement("button");
    closeButton.textContent = "❌";
    closeButton.addEventListener("click", () => {
        settingsMenu.style.display = settingsMenu.style.display == "none" ? "block" : "none";
    })

    settingsMenu.appendChild(title);
    settingsMenu.appendChild(description);
    settingsMenu.appendChild(closeButton);
    settingsMenu.appendChild(deleteButton);
    settingsMenu.appendChild(downloadButton);

    return settingsMenu;
}

function calculateFileType(size: number) {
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



function getFileIcon(fileName: string, icon: HTMLImageElement) {
    if (fileName == null)
        return;

    const fileType = fileName.split(".").pop()?.toLowerCase();

    if (fileType == "png")
        icon.src = "/images/images.jpg";
    else if (fileType == "txt")
        icon.src = "/images/textFile.png";
    else
        icon.src = "/images/fileNotFoundIcon.jpg"
}