api = "http://127.0.0.1:8000";
download = "/download/";
upload = "/upload/";
getAllFiles = "/getFiles"

async function downloadFile()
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
        // Geht durch alle Datein, erstellt Element
        for (var i = 0; i < result["files"].length; i++)
        {
            var card = document.createElement("div");
            card.className = "card";

            let settingsMenu = document.createElement("div");
            settingsMenu.style.background = "green";
            // Versteck das Menü
            settingsMenu.style.display = "none";

            var test = document.createElement("p");
            test.textContent ="Wenn du das siehst funktioniert das Settings-Panel jedoch ist es noch nicht fertig!";
            settingsMenu.appendChild(test);
            
            var lastModifiedDate = document.createElement("p");
            let date = new Date(result["files"][i]["modified"] * 1000)
            lastModifiedDate.textContent = date.toLocaleString("de-DE");

            var name = document.createElement("p");
            name.textContent = result["files"][i]["name"];
            
            var icon = document.createElement("img");
            icon.className = "file-icon";

            // Holt sich den FileTyp anhand des Wortes nach dem Punk
            var fileType = result["files"][i]["name"].split(".").pop().toLowerCase();
            if (fileType === "png")
                icon.src = "images.jpg";
            else
                icon.src = "textFile.png";

            

            var size = document.createElement("p");
            var fileSize = result["files"][i]["size"] / 1000;
            fileSize = fileSize.toFixed(2);
            size.textContent = fileSize + "kb";
            
            var button = document.createElement("button")
            button.textContent = "⚙️";
            button.addEventListener("click", () =>{
                settingsMenu.style.display = settingsMenu.style.display == "none" ? "block" : "none"; 
            })

            card.appendChild(icon);
            card.appendChild(name);
            card.appendChild(size);
            card.appendChild(lastModifiedDate);
            card.appendChild(button);
            card.appendChild(settingsMenu);
            
            list.appendChild(card);
            
        }
    
        console.log(result);
    }
    catch (error)
    {
        console.error("Fetch-Error:",error)
    }

    function openMenu()
    {
        console.log("test");
    }
}