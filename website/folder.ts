import { api, getAllFiles, getCurrentDirectory, goBack, goTo } from "./config.js";
import { displayAllFiles, removeAllData } from "./file.js";

function setupEvents() {
    const buttonBack = document.getElementById("goBack");

    if (!buttonBack) return;

    buttonBack.addEventListener("click", async () => {
        goBackFunc();
    });


    const folderDeleteButton = document.getElementById("deleteFolder");
    if (!folderDeleteButton) return;
    folderDeleteButton.addEventListener("click", ()=>
    {
        deleteFolder("test");
    });
}

async function goToFolder(path:string) {
    if (path == null)
        return;

    try {
        const response = await fetch(api + goTo + path.trim());

        if (!response.ok) {
            alert("Ordner konnte nicht gefunden werden!");
            return;
        }

        const files = await response.json();
        console.log("Files:", files);
        
        
        console.log("Gelöscht!");
        const test = document.getElementById("list-files");
        if (!test) return;
        removeAllData(test, 1);
    
        getCurrentPath();
        displayAllFiles();
    } 
    catch (error) {
        console.error("Fehler:", error);
    }
}

async function getCurrentPath() {
    try {
        const response = await fetch(api + getCurrentDirectory);

        if (!response.ok) return;

        const data = await response.json();

        const pathDisplay = document.getElementById("filePathDisplay");
        if (pathDisplay) {
            pathDisplay.textContent = `Aktueller Pfad: ${data['path']}`;
        }
    } catch (error) {
        console.error("Error:", error);
    }
}

async function goBackFunc() {
    try {
        const response = await fetch(api + goBack);
        if (!response.ok)
            return;

        getCurrentPath();
        displayAllFiles();
    }
    catch (error) {
        console.error("Error:", error);
    }
}

export async function getAllFolders(): Promise<boolean> {

    try {
        const response = await fetch(api + getAllFiles);
        if (!response.ok)
            return false;

        const result = await response.json();
       
        const resultLength = result["folders"].length;
        if (resultLength == 0)
            return false;

        const list = document.getElementById("list-files");
        if (list == null)
            return false;
        
        // Geht durch alle Datein, erstellt Element
        for (var i = 0; i < resultLength; i++) 
        {
            // Hilfs-Variablen
            const currentFileName = result["folders"][i]["name"];

            var card = document.createElement("div");
            card.className = "card";

            var lastModifiedDateText = document.createElement("p");
            lastModifiedDateText.textContent = "Keine Zeitangabe!";

            var name = document.createElement("p");
            name.textContent = currentFileName;

            var icon = document.createElement("img");
            icon.className = "file-icon";

            // Setzt das Icon des Datei-Elements
            icon.src = "/images/directory.png";

            var sizeText = document.createElement("p");

            var button = document.createElement("button")
            button.textContent = "ℹ️";

            card.appendChild(icon);
            card.appendChild(name);
            card.appendChild(sizeText);
            card.appendChild(lastModifiedDateText);
            card.appendChild(button);

            list.appendChild(card);

            button.addEventListener("click",()=>{
                goToFolder(currentFileName);
            });
        }
        return true;
    }
    catch (error) {
        console.error("Error:", error);
        return false;
    }
}


async function deleteFolder(path: string) {
    try{
        console.log("Aufgerufen");
        const response = await fetch(api + "/deleteFolder/Test123",
        {
            method: "DELETE"
        });

        if (!response.ok)
            return;

        const data = await response.json();
        console.log(data.message);
        
        if (data.status_code == 202)
            console.log("Erfolgreich gelöscht!");
        else
            console.log("Etwas ist schiefgelaufen!");
        
        displayAllFiles();
    }
    catch (error)
    {
        console.error("Error", error);
    }
}




function readFoldername() {
    const inputfield = document.getElementById("newFolder") as HTMLInputElement;
    const button = document.getElementById("createFolder");

    if (!inputfield || !button)
        return;

    button.addEventListener("click", () => {
        const name = inputfield.value.trim();

        if (!name)
            return;

        createFolder(name);
    });
}

async function createFolder(name: string): Promise<void> {
    const response = await fetch(api + "/newFolder/" + encodeURIComponent(name), {
        method: "POST"
    });

    if (!response.ok)
        return;
    const data = await response.json();
    console.log("Antwort:" + data['message']);
}

readFoldername();
setupEvents();
getCurrentPath();
