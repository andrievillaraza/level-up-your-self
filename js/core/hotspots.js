/**
 * creates and manages interactive areas and exhibit indicators within museum scenes.
 */

import { getExhibit } from "../data/exhibits.js";
import { isExhibitComplete } from "./progress.js";

function createExhibitIndicator(hotspot) {
    if (hotspot.type !== "exhibit") {
        return null;
    }

    const exhibit = getExhibit(hotspot.target);

    if (!exhibit) {
        return null;
    }

    let iconName;
    let status;

    if (!exhibit.required) {
        iconName = "bonus";
        status = "Optional exhibit";
    } else if (isExhibitComplete(exhibit.gallery, exhibit.id)) {
        iconName = "explored";
        status = "Completed exhibit";
    } else {
        iconName = "unexplored";
        status = "Unfinished exhibit";
    }

    const indicator = document.createElement("img");

    indicator.className = `hotspot-indicator ${iconName}`;
    indicator.alt = status;
    indicator.draggable = false;

    indicator.addEventListener("error", () => {
        indicator.remove();
    }, { once: true });

    indicator.src = `./assets/icons/${iconName}.png`;

    return indicator;
}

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

        const indicator = createExhibitIndicator(hotspot);

        if (indicator) {
            button.append(indicator);

            button.setAttribute(
                "aria-label",
                `${hotspot.label} — ${indicator.alt}`
            );
        }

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