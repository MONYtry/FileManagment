import { api, getCurrentDirectory, goBack, goTo } from "./config.js";
function goToFolder() {
    const button = document.getElementById("confirmDir");
    const buttonBack = document.getElementById("goBack");
    const buttonWhereAmI = document.getElementById("whereAmI");
    const inputField = document.getElementById("navIntoDir");
    if (!button || !inputField || !buttonBack || !buttonWhereAmI)
        return;
    buttonWhereAmI.addEventListener("click", async () => {
        try {
            const response = await fetch(api + getCurrentDirectory);
            if (!response.ok)
                return;
            const data = await response.json();
            const pathDisplay = document.getElementById("currentPath");
            if (pathDisplay) {
                pathDisplay.textContent = `Aktueller Pfad: ${data['path']}`;
            }
        }
        catch (error) {
            console.error("Error:", error);
        }
    });
    buttonBack.addEventListener("click", async () => {
        try {
            const response = await fetch(api + goBack);
            if (!response.ok)
                return;
            console.log("Back we go!");
        }
        catch (error) {
            console.error("Error:", error);
        }
    });
    button.addEventListener("click", async () => {
        const directory = inputField.value.trim();
        if (!directory)
            return;
        try {
            const response = await fetch(api + goTo + "hehe");
            if (!response.ok) {
                alert("Ordner konnte nicht gefunden werden!");
                return;
            }
            const files = await response.json();
            console.log("Files:", files);
        }
        catch (error) {
            console.error("Fehler:", error);
        }
    });
    console.log("hi");
}
goToFolder();
