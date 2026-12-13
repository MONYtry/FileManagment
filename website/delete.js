import {api} from "./config.js";

export async function deleteFile(fileName) {
    try {
        var response = await fetch(api + "/delete/" + encodeURIComponent(fileName), { method: "DELETE" });
        if (!response.ok) {
            errorParagraph.innerHTML = `Hey etwas ist schief gelaufen bei dem Vorgang!`;
            return;
        }
        errorParagraph.innerHTML = "ES HAT GEKLAPPT!";
        displayAllFiles();
    }
    catch (error) {
        errorParagraph.innerHTML = `Datein konnten nicht gelöscht werden!`;
    }
}