///////////////////
//               //
//    MAIN-FILE  //
//              //
//////////////////

import { Prefix_LOG } from "./config.js";
import { sendErrorPopup } from "./error.js";
import { displayAllFiles } from "./file.js";
import { getAllFolders } from "./folder.js";


async function update()
{
    if (await displayAllFiles())
        console.log(`${Prefix_LOG} Datein wurden erfolgreich geladen!`);
    else
        sendErrorPopup("Datein konnten nicht geladen werden");
    
    if (await getAllFolders())
        console.log(`${Prefix_LOG} Ordner wurden erfolgreich geladen!`);
    else
        sendErrorPopup("Ordner konnten nicht geladen werden");
}


function loadEvents() {
    const loadFileButton = document.getElementById("loadData");
    if (loadFileButton == null) {
        sendErrorPopup("Refresh-Button konnte nicht gefunden werden!");
        return;
    }

    loadFileButton.addEventListener("click", update);
}

loadEvents()
update();
