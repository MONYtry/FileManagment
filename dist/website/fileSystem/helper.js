function openInNewTab(url) {
    if (!url)
        return;
    // Versucht neuen Tab zu erstellen und wecheselt anschließend dort hin
    const newTab = window.open(url, "_blank");
    if (!newTab)
        return;
    newTab.focus();
}
document.getElementById("aboutMony")?.addEventListener("click", (event) => {
    // Verhinderung des standard-events
    // Weil ansonsten die aktuelle Website auch die URL laden würde
    event.preventDefault();
    openInNewTab("https://github.com");
});
export function sendError(message) {
    if (message == null)
        return false;
    console.error(message);
    return true;
}
