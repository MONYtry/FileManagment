import { api, errorParagraph } from "./config.js";
import { sendError } from "./helper.js";
import { displayAllFiles } from "./index.js";
import { settingsMenu } from "./card.js";

// fileName: string definiert das es ein String ist welcher erwartet wird!
// Promise<Void> bedeutet das die Function asyncron ist
export async function deleteFile(fileName: string): Promise<void> {
    try {
        if (errorParagraph == null)
            return;
        
        const response = await fetch(api + "/delete/" + encodeURIComponent(fileName), { method: "DELETE" });
        if (!response.ok) {
            errorParagraph.innerHTML = `Hey etwas ist schief gelaufen bei dem Vorgang!`;
            return;
        }
        errorParagraph.innerHTML = "Datei wurde gelöscht";
        await displayAllFiles();
        settingsMenu.style.display = "none";

    }
    catch (error: unknown) {
        sendError("Fehler: " + error);
    }
}