import { api, getAllFiles, errorParagraph } from "./config.js";
import { deleteFile } from "./delete.js";
import { downloadFile } from "./download.js";
import { sendError } from "./helper.js";
import { toggleUploadMenu } from "./upload.js";

export var dataIsOk: boolean;
export let settingsMenu: HTMLDivElement;

displayAllFiles();
loadEvents();

export async function displayAllFiles()
{
    console.log("Datein werden geladen");
    if (errorParagraph == null)
    {
        console.error("Der Error-paragraph wurde nicht gefunden!");
        return;
    }
        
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
            dataIsOk = true;

            const parent = document.getElementById("infobox");
            
            if (parent == null) return; 
            if (document.getElementById("tipCard") != null) return;
            const infoCard = createCard();

            parent.appendChild(infoCard);
            console.log("Es wurden keine Datein gefunden!");
            return;
        }

        // Entfernung alter Daten
        removeAllData(list, 1);

        // Geht durch alle Datein, erstellt Element
        for (var i = 0; i < resultLength; i++)
        {
            // Hilfs-Variablen
            const currentFileName = result["files"][i]["name"];
            

            var card = document.createElement("div");
            card.className = "card";

            const settingsMenu = createSettingsMenu(currentFileName);
            
            var lastModifiedDateText = document.createElement("p");
            let date = new Date(result["files"][i]["modified"] * 1000);
            lastModifiedDateText.textContent = date.toLocaleString("de-DE");

            var name = document.createElement("p");
            name.textContent = currentFileName;
            
            var icon = document.createElement("img");
            icon.className = "file-icon";

            // Setzt das Icon des Datei-Elements
            getFileIcon(currentFileName, icon);
            
            var sizeText = document.createElement("p");
            var fileSize = result["files"][i]["size"] / 1000;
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
            
            list.appendChild(card);
            dataIsOk = true;
        }
    
        console.log(result);
    }
    catch (error)
    {
        sendError("Fetch-Error: "+ error);
        dataIsOk = false;

        const menu = document.createElement("div");
        menu.className = "no-connection"
        const title = document.createElement("h2");
        title.textContent = "Keine Verbindung..";

        const description = document.createElement("p");
        description.innerHTML = "Hey, es tut uns leid, wir können aktuell keine Verbindung herstellen <br> Bitte versuche es später erneut!";
        
        menu.appendChild(title);
        menu.appendChild(description);
        document.body.appendChild(menu);
    }
}

function createCard()
{
    const card = document.createElement("div");
    card.className = "info-bar";
    card.id = "tipCard";

    const name = document.createElement("h3");
    name.textContent = "Info";

    const description = document.createElement("p");
    description.textContent = "Hey dein Odner scheint leer zu sein, lade hier Datein hoch und verwalte sie!";

    const pressMe = document.createElement("p");
    pressMe.textContent = "Klicke hier!";
    pressMe.className = "uploadPressMe";
    pressMe.addEventListener("click", () => {
        toggleUploadMenu();
    });

    const button = document.createElement("button");
    button.textContent = "❌";
    button.addEventListener("click", () => {
        closeTip();
    })
    card.appendChild(name);
    card.appendChild(description);
    card.appendChild(pressMe);
    card.appendChild(button);

    return card;
}

function closeTip()
{
    const tip = document.getElementById("tipCard");
    if (tip == null)
        return;
    tip.style.display = tip.style.display == "none" ? "block" : "none";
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
        sendError("Refresh-Button konnte nicht gefunden werden!");
        return;
    }
    
    loadFileButton.addEventListener("click", displayAllFiles);
}

function removeAllData(list: HTMLElement, maxValue: number)
{
    // Entfernt alle Einträge bevor die neuen dazu kommen!
    while (list.children.length > maxValue) {
        if (list.lastElementChild == null) break;
        list.removeChild(list.lastElementChild);
    }
}

function getFileIcon(fileName: string, icon: HTMLImageElement)
{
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

