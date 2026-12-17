import { api, download } from "./config.js";
import { sendError } from "./helper.js";
// Nuzung von Promise<voi> zum deklarieren einer asyncronen function
export async function downloadFile(file) {
    try {
        window.location.href = api + download + encodeURIComponent(file);
    }
    catch (error) {
        sendError("Fehler: Datei konnte nicht gefunden werden!");
    }
}
