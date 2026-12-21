import { api, getAllFiles, Prefix_ERROR } from "./config.js";
import { sendError } from "./helper.js";
import { toggleUploadMenu } from "./upload.js";
import { createCard } from "./card.js";
import { sendErrorPopup } from "./error.js";

export var dataIsOk: boolean;

export async function displayAllFiles(): Promise<boolean>
{       
    try 
    {
        const response = await fetch(api + getAllFiles);
        if (!response.ok)
        {
            console.log("Fehler beim Fetchen!");
            return false;
        }
        
        const result = await response.json();

        const list = document.getElementById("list-files");
        if (list == null)
            return false;
        
        const resultLength = result["files"].length;
        if (resultLength == 0)
        {
            dataIsOk = true;

            const parent = document.getElementById("infobox");
            
            if (parent == null) 
                return false; 

            if (document.getElementById("tipCard") != null) 
                return false;
            
            const infoCard = createInfoCard();

            parent.appendChild(infoCard);
            sendErrorPopup("Es wurden keine Datein gefunden!");
            return false;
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
        
        return true;
    }
    catch (error)
    {
        sendError(`${Prefix_ERROR} Fetch-Error: ` + error);
        sendErrorPopup("Es ist ein Fehler aufgetreten!");
        
        dataIsOk = false;

        const menu = document.createElement("div");
        menu.className = "no-connection"
        
        const title = document.createElement("h2");
        title.textContent = "Keine Verbindung..";

        const description = document.createElement("p");
        description.innerHTML = "Hey, es tut uns leid, wir können aktuell keine Verbindung herstellen <br>"
        "Bitte versuche es später erneut!";
        
        menu.appendChild(title);
        menu.appendChild(description);
        document.body.appendChild(menu);

        return false;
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



export function removeAllData(list: HTMLElement, maxValue: number)
{
    // Entfernt alle Einträge bevor die neuen dazu kommen!
    while (list.children.length > maxValue) {
        if (list.lastElementChild == null) break;
        list.removeChild(list.lastElementChild);
    }
}


