import {api, upload} from "./config.js";
import { displayAllFiles, dataIsOk } from "./index.js";
import { sendError } from "./helper.js";

loadEvents();

export async function uploadFile(event: Event): Promise<void> {
    // Verhindert seiten Reload
    event.preventDefault();
 
    // Deklariert mit "as (element)" genau was gemeint ist!
    let fileElement = document.getElementById("upload") as HTMLInputElement;
    if (fileElement == null)
        return;

    // Nutzung von ?. bedeutet das selbe wie if (element == null) return undefined 
    let file = fileElement.files?.[0];
    if (file == null)
        return;

    const form = document.getElementById("dateiForm") as HTMLFormElement;
    if (form == null)
        return;

    var formData = new FormData(form)
    formData.append("file", file);

    // Sendet eine POST-Anfrage an den Server mit dem Inhalt des Forms
    const response = await fetch(api + upload,{
        method: "POST",
        body: formData
    });
    if (!response.ok)
    {
        if (sendError("Etwas ist bei dem Upload schief gelaufen..."))
            return;
    }

    await displayAllFiles();
    toggleUploadMenu();
}

function loadEvents()
{
    const uploadbutton = document.getElementById("submit");

    if (uploadbutton == null || !(uploadbutton instanceof HTMLButtonElement))
        return;

    uploadbutton.addEventListener("click", uploadFile);

    const menu = document.getElementById("uploadMenu");
    if (menu == null )
        return;
    menu.style.display = "none";

    const buttonMenu = document.getElementById("uploadMenuButton");
    if (buttonMenu == null || !(buttonMenu instanceof HTMLButtonElement))
        return;
    buttonMenu.addEventListener("click", () => {
        toggleUploadMenu();
    })

    const closeButton = document.getElementById("closeButton");
    if (closeButton == null || !(closeButton instanceof HTMLButtonElement))
        return;
    closeButton.addEventListener("click", () => {
        toggleUploadMenu();
    })
}

export function toggleUploadMenu() {
    if (!dataIsOk)
        return;

    const menu = document.getElementById("uploadMenu");
    const background = document.getElementById("backgroundBlur");

    if (menu == null || background == null)
        return;

    // Nutzung von einem Bool weil ich keinen Repeditiven Code haben wollte 
    const isOpen = menu.style.display != "block";

    menu.style.display = isOpen ? "block" : "none";
    background.style.display = isOpen ? "block" : "none";
}

function readUpload() {
    const inputfield = document.getElementById("newFolder") as HTMLInputElement;
    const button = document.getElementById("createFolder");

    if (!inputfield || !button)
        return;

    button.addEventListener("click", () => {
        const name = inputfield.value.trim();

        if (!name)
            return;

        uploadFolder(name);
    });
}

async function uploadFolder(name: string): Promise<void>
{
    const response = await fetch(api + "/newFolder/" + encodeURIComponent(name), {
        method: "POST"
    });

    if (!response.ok)
        return;
    const data = await response.json();
    console.log("Antwort:" + data['message']);
}

readUpload();


function goToFolder() {
    const button = document.getElementById("confirmDir");
    const buttonBack = document.getElementById("goBack");
    const buttonWhereAmI = document.getElementById("whereAmI");

    const inputField = document.getElementById("navIntoDir") as HTMLInputElement;

    if (!button || !inputField || !buttonBack || !buttonWhereAmI) return;
    buttonWhereAmI.addEventListener("click", async () => {
        try {
            const response = await fetch(api + "/currentDirectory");

            if (!response.ok) return;

            const data = await response.json();

            const pathDisplay = document.getElementById("currentPath");
            if (pathDisplay) {
                pathDisplay.textContent = `Aktueller Pfad: ${data['path']}`;
            }

        } catch (error) {
            console.error("Error:", error);
        }
    });
    buttonBack.addEventListener("click", async () =>
    {
        try {
            const response = await fetch(api + `/goBack`);
            if (!response.ok)
                return;
            console.log("Back we go!");
        }
        catch (error)
        {
            console.error("Error:", error);
        }
    });

    button.addEventListener("click", async () => {
        const directory = inputField.value.trim();

        if (!directory) return;

        try {
            const response = await fetch(api + `/goTo/hehe`);

            if (!response.ok) {
                alert("Ordner konnte nicht gefunden werden!");
                return;
            }

            const files = await response.json();
            console.log("Files:", files);
        } catch (error) {
            console.error("Fehler:", error);
        }
    });
}

goToFolder();