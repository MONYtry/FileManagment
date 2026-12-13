import {api, upload} from "./config.js";

export function uploadFile(event) {
    // Verhindert seiten Reload
    event.preventDefault();
 
    const form = document.getElementById("dateiForm");
    var file = document.getElementById("upload").files[0];
    if (file == null)
        return;

    var formData = new FormData(form)
    formData.append("file", file);

    fetch(api + upload,{
        method: "POST",
        body: formData
    });
}
