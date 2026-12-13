import { api, download, upload, getAllFiles, errorParagraph} from "./config.js";
import { deleteFile } from "./delete.js";
import { downloadFile } from "./download.js";
import {uploadFile} from "./upload.js";

document.getElementById("loadFiles").addEventListener("click", displayAllFiles);
displayAllFiles();

const button = document.getElementById("submit");
button.addEventListener("click", uploadFile);


async function displayAllFiles()
{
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

            let settingsMenu = document.createElement("div");
            settingsMenu.style.display = "none"; // Versteck das Menü
            settingsMenu.className = "settingsMenu";

            var deleteButton = document.createElement("button");
            deleteButton.textContent ="Löschen";

            var downloadButton = document.createElement("button");
            downloadButton.textContent = "Herunterladen";
            downloadButton.onclick = () => downloadFile(currentFileName);
            settingsMenu.appendChild(downloadButton);
            
            // Nutzung der Arrow Function
            // Es wird genutzt um Code nicht direkt auszuführen
            deleteButton.onclick = () => deleteFile(currentFileName);
            settingsMenu.appendChild(deleteButton);
            
            var lastModifiedDate = document.createElement("p");
            let date = new Date(result["files"][i]["modified"] * 1000)
            lastModifiedDate.textContent = date.toLocaleString("de-DE");

            var name = document.createElement("p");
            name.textContent = currentFileName;
            
            var icon = document.createElement("img");
            icon.className = "file-icon";

            // Holt sich den FileTyp anhand des Wortes nach dem Punk
            if (fileType === "png")
                icon.src = "images.jpg";
            else
                icon.src = "textFile.png";

            var size = document.createElement("p");
            var fileSize = result["files"][i]["size"] / 1000;
            fileSize = fileSize.toFixed(2);
            size.textContent = fileSize + "kb";
            
            var button = document.createElement("button")
            button.textContent = "⚙️";
            button.addEventListener("click", () =>{
                settingsMenu.style.display = settingsMenu.style.display == "none" ? "block" : "none"; 
            })

            card.appendChild(icon);
            card.appendChild(name);
            card.appendChild(size);
            card.appendChild(lastModifiedDate);
            card.appendChild(button);
            card.appendChild(settingsMenu);
            
            list.appendChild(card);
            
        }
    
        console.log(result);
    }
    catch (error)
    {
        console.error("Fetch-Error:",error)
        errorParagraph.innerHTML = `Datein konnten nicht geladen werden! <br> Bitte versuche es später erneut!`;
    }

   
}