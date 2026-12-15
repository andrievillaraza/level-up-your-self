/**
 * creates reusable pixel-art icons and adds them to interface controls.
 */

export function createIcon(name) {
    const icon = document.createElement("img");

    icon.className = "ui-icon";
    icon.src = `./assets/icons/${name}.png`;
    icon.alt = "";
    icon.draggable = false;

    return icon;
}

export function setButtonIcon(button, name, label) {
    const icon = createIcon(name);
    const text = document.createElement("span");

    text.textContent = label;

    button.replaceChildren(icon, text);

    return button;
}