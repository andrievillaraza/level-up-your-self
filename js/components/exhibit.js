const dialog = document.getElementById("exhibit-dialog");
const title = document.getElementById("exhibit-title");
const content = document.getElementById("exhibit-content");
const closeButton = document.getElementById("close-dialog");

export function openExhibit(exhibit) {
    if (!exhibit) {
        console.error("Exhibit data not found.");
        return;
    }

    title.textContent = exhibit.title;
    content.replaceChildren();

    const description = document.createElement("p");
    description.textContent = exhibit.description;

    content.appendChild(description);

    if (!dialog.open) {
        dialog.showModal();
    }
}

export function closeExhibit() {
    dialog.close();
}

export function initializeExhibit() {
    closeButton.addEventListener("click", closeExhibit);

    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
            closeExhibit();
        }
    });
}