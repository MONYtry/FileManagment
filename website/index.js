api = "http://127.0.0.1:8000/download/";

async function getAllFiles()
{
    try {
        const input = document.getElementById("InputField");

        if (!input.value.trim())
            return;

        window.location.href = api + encodeURIComponent(input.value.trim());
    }
    catch (error)
    {
        console.error("Fehler: Datei konnte nicht gefunden werden!");
    }
}


const button = document.getElementById("submit");
button.addEventListener("click", sendFile);

function sendFile(event) {
    // Verhindert seiten Reload
    event.preventDefault();
    console.log(document.getElementById("upload").files[0]);
    console.log("Gedürckt");

    const form = document.getElementById("dateiForm");
    
    var formData = new FormData(form)
    formData.append("file", document.getElementById("upload").files[0]);

    fetch("http://127.0.0.1:8000/upload",{
        method: "POST",
        body: formData
    });
}