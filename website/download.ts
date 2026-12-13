import { api, download } from "./config.js";

// Nuzung von Promise<voi> zum deklarieren einer asyncronen function
export async function downloadFile(file: string): Promise<void>
{
    try {
        window.location.href = api + download + encodeURIComponent(file);
    }
    catch (error)
    {
        console.error("Fehler: Datei konnte nicht gefunden werden!");
    }
}