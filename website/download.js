import {api,download} from "./config.js";

export async function downloadFile(file)
{
    try {
        window.location.href = api + download + encodeURIComponent(file);
    }
    catch (error)
    {
        console.error("Fehler: Datei konnte nicht gefunden werden!");
    }
}