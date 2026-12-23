import { api } from "../fileSystem/config.js";

const e = "http://127.0.0.1:8000";

async function login()
{
    const username = document.getElementById("username") as HTMLInputElement;
    const password = document.getElementById("password") as HTMLInputElement;
    console.log("HEHehehe");
    if (username.value.trim() == "" || password.value.trim() == "")
        return;

    try{
        const response = await fetch(api + "/registerU=" + username.value + "P=" + password.value,{
            method: "POST"
        });

        if (!response.ok)
            alert("Etwas ist schiefgelaufen");

        const data = await response.json();
        console.log(data);
    }
    catch (error)
    {
        console.log("Error:", error);
    }
}

function setupEvent()
{
    const loginButton = document.getElementById("loginButton");
    if (!loginButton) return;

    loginButton.addEventListener("click", async () =>
    {
        login();
    })
}

setupEvent();