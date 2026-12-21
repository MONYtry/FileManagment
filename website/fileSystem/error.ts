export function sendErrorPopup(message: string)
{
    if (message == null)
        return;

    const id = "ErrorPopup";
    const oldPopup = document.getElementById(id);

    if (oldPopup != null)
        oldPopup.remove();


    const popup = document.createElement("div");
    popup.id = id;

    const h2 = document.createElement("h2");
    h2.textContent = "Oops";

    const p = document.createElement("p");
    p.textContent = message;

    const closeButton = document.createElement("button");
    closeButton.textContent = "❌";
    closeButton.addEventListener("click", () =>
    {
        closeErrorPopup();
    });

    popup.appendChild(h2);
    popup.appendChild(p);
    popup.appendChild(closeButton);

    document.body.appendChild(popup);
}

function closeErrorPopup()
{
    const id = "ErrorPopup";
    const oldPopup = document.getElementById(id);

    if (oldPopup == null)
        return;
    else
        oldPopup.style.display = "none";
}

