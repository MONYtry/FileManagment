import {api, upload} from "./config.js";
import { dataIsOk } from "./index.js";

loadEvents();


export function uploadFile(event) {
    // Verhindert seiten Reload
    event.preventDefault();
 
    const form = document.getElementById("dateiForm");
    var file = document.getElementById("upload").files[0];
    if (file == null)
        return;

    var formData = new FormData(form)
    formData.append("file", file);

    fetch(api + upload,{
        method: "POST",
        body: formData
    });
}

async function toggleUploadMenu()
{
    

    const menu = document.getElementById("uploadMenu");
    menu.style.display = menu.style.display == "none" ? "block" : "none";
}

function loadEvents()
{
    const uploadbutton = document.getElementById("submit");
    uploadbutton.addEventListener("click", uploadFile);

    const menu = document.getElementById("uploadMenu");
    menu.style.display = "none";

    const buttonMenu = document.getElementById("uploadMenuButton");
    buttonMenu.addEventListener("click", () => {
        toggleUploadMenu();
    })

    const closeButton = document.getElementById("closeButton");
    closeButton.addEventListener("click", () => {
        toggleUploadMenu();
    })
}
