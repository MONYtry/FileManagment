
async function setup() {
    const infoButton = document.getElementById("infoButton");
    
    console.log("Geclickt!");

    if (infoButton == null)
        return;

    infoButton.addEventListener("click",  () => {
        openInfoMenu();
    });
}
async function openInfoMenu(): Promise<void> {
    const menu = document.createElement("div");
    menu.id = "infoMenu";

    const h1 = document.createElement("h1");
    h1.textContent = " ℹ️ Home-Cloud"
    
    const closeButton = document.createElement("button");
    closeButton.textContent = "❌";

    closeButton.addEventListener("click", () =>{
        toggleMenu();
    })

    let total = await getCommitAmount() 

    const p = document.createElement("p");
    p.innerHTML = `
    <b>Statistiken</b> <br>
    Commits: ${total}<br>
    Arbeit: 19 Stunden <br><br>

    Ich habe dieses Projekt gebaut um unabhänig von Kontroll-Süchtigen Konzernen zu sein welche jeden unserer täglichen Schritte <br>
    Monetarisiert und überwatch. <br>
    Wo beginnt und endet Privatsphäre?<br><br>
    <b>#Self-Hosting DIY AntiSurveillance ♥️</b>`;
    menu.appendChild(closeButton);
    menu.appendChild(h1);
    menu.appendChild(p);

    menu.style.display = "none";
    document.body.appendChild(menu);
    toggleMenu();
}

function toggleMenu()
{
    const menu = document.getElementById("infoMenu");
    const background = document.getElementById("backgroundBlur");

    if (!menu || !background) return;

    const isOpen = menu.style.display != "block";
    menu.style.display = isOpen ? "block" : "none";
    background.style.display = isOpen ? "block" : "none";
}

setup();


async function getCommitAmount(): Promise<number> {
    const response = await fetch(`https://api.github.com/repos/MONYtry/FileManagment/commits`);

    if (!response.ok)
        return 0;

    const commits = await response.json();
    return commits.length;
}