import {api, upload} from "./config.js";
import { displayAllFiles, dataIsOk } from "./index.js";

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

    const response = await fetch(api + upload,{
        method: "POST",
        body: formData
    });
    if (!response.ok)
    {
        console.error("Etwas ist bei dem Upload schief gelaufen...");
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
    if (menu == null)
        return;
    menu.style.display = menu.style.display == "none" ? "block" : "none";
}

