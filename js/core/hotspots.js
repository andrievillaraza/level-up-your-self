/** creates and manages interactive areas within museum scenes. */

export function renderHotspots(hotspots, onInteract) {
    const container = document.getElementById("hotspots");

    container.replaceChildren();

    for (const hotspot of hotspots) {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "hotspot";
        button.dataset.id = hotspot.id;

        button.setAttribute("aria-label", hotspot.label);
        button.title = hotspot.label;

        button.style.left = `${hotspot.x}%`;
        button.style.top = `${hotspot.y}%`;
        button.style.width = `${hotspot.width}%`;
        button.style.height = `${hotspot.height}%`;

        button.addEventListener("click", () => {
            onInteract(hotspot);
        });

        container.appendChild(button);
    }
}

export function clearHotspots() {
    document.getElementById("hotspots").replaceChildren();
}

export function setHotspotDebug(enabled) {
    document.getElementById("scene").classList.toggle("debug", enabled);
}