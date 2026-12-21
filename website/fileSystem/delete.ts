import { api } from "./config.js";
import { sendError } from "./helper.js";
import { displayAllFiles } from "./file.js";
import { settingsMenu } from "./card.js";
import { sendErrorPopup } from "./error.js";

// fileName: string definiert das es ein String ist welcher erwartet wird!
// Promise<Void> bedeutet das die Function asyncron ist
export async function deleteFile(fileName: string): Promise<void> {
    try {        
        const response = await fetch(api + "/delete/" + encodeURIComponent(fileName), { method: "DELETE" });
        if (!response.ok) {
            sendErrorPopup(`Hey etwas ist schief gelaufen bei dem Vorgang!`);
            return;
        }
        sendErrorPopup("Datei wurde gelöscht");
        
        await displayAllFiles();
        settingsMenu.style.display = "none";

    }
    catch (error: unknown) {
        sendError("Fehler: " + error);
    }
}