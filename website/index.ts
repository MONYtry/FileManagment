import { api, getAllFiles, errorParagraph } from "./config.js";
import { sendError } from "./helper.js";
import { toggleUploadMenu } from "./upload.js";
import { createCard } from "./card.js";
import { getAllFolders } from "./folder.js";

export var dataIsOk: boolean;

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
            const infoCard = createInfoCard();

            parent.appendChild(infoCard);
            console.log("Es wurden keine Datein gefunden!");
            return;
        }
        else
        {
            const oldInfoCard = document.getElementById("tipCard");
            if (oldInfoCard != null)
                oldInfoCard.remove();
        }

        // Entfernung alter Daten
        removeAllData(list, 1);

        // Geht durch alle Datein, erstellt Element
        for (var i = 0; i < resultLength; i++)
        {
            const currentFileName = result["files"][i]["name"];
            createCard(currentFileName,result,i,list);
            dataIsOk = true;
        }
        getAllFolders();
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

function createInfoCard()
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

export function removeAllData(list: HTMLElement, maxValue: number)
{
    // Entfernt alle Einträge bevor die neuen dazu kommen!
    while (list.children.length > maxValue) {
        if (list.lastElementChild == null) break;
        list.removeChild(list.lastElementChild);
    }
}


