api = "http://127.0.0.1:8000";
download = "/download/";
upload = "/upload/";
getAllFiles = "/getFiles"

async function getAllFiles()
{
    try {
        const input = document.getElementById("InputField");

        if (!input.value.trim())
            return;
        window.location.href = api + download + encodeURIComponent(input.value.trim());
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
 
    const form = document.getElementById("dateiForm");
    var file = document.getElementById("upload").files[0];
    if (file == null)
    {
        console.log("Hey du hast keine Datei angeben!");
        return;
    }

    var formData = new FormData(form)
    formData.append("file", file);

    fetch(api + upload,{
        method: "POST",
        body: formData
    });
}

async function displayAllFiles()
{
    try 
    {
        const response = await fetch(api + "/getFiles");
        if (!response.ok)
        {
            console.log("Fehler beim Fetchen!");
            return;
        }

        const result = await response.json();
        const list = document.getElementById("list-files");
        for (var i = 0; i < result["files"].length; i++)
        {
            var card = document.createElement("div");
            card.className = "card";

            var name = document.createElement("p");
            name.textContent = result["files"][i]["name"];
            
            var fileType = result["files"][i]["name"].split(".").pop().toLowerCase();
            if (fileType === "png")
            {
                var icon = document.createElement("img");
                icon.src = "images.jpg";
                icon.className = "file-icon";
                card.appendChild(icon);
            }
            

            var size = document.createElement("p");
            var fileSize = result["files"][i]["size"] / 1000;
            fileSize = fileSize.toFixed(2);
            size.textContent = fileSize + "kb";
            
            card.appendChild(name);
            card.appendChild(size);
            list.appendChild(card);
            
        }
    
        console.log(result);
    }
    catch (error)
    {
        console.error("Fetch-Error:",error)
    }
}