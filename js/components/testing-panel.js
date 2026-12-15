/**
 * provides a temporary interface for testing room interactions.
 */

import { rooms } from "../data/rooms.js";

import {
    isRoomUnlocked,
    isExhibitComplete,
    getGalleryProgress
} from "../core/progress.js";

export function renderTestingPanel(
    container,
    roomId,
    onInteraction
) {
    const room = rooms[roomId];

    if (!room) return;

    container.replaceChildren();

    const panel = document.createElement("section");
    panel.className = "testing-panel";

    const heading = document.createElement("h2");
    heading.textContent = room.name;

    const description = document.createElement("p");
    description.textContent = "Developer Testing Mode";

    panel.append(heading, description);

    const galleries = [
        "material",
        "spiritual",
        "filipino",
        "meaning",
        "growth"
    ];

    if (galleries.includes(roomId)) {
        const progress = getGalleryProgress(roomId);

        const counter = document.createElement("p");

        counter.textContent =
            `Required exhibits: ${progress.completed}/${progress.total}`;

        panel.append(counter);
    }

    const grid = document.createElement("div");
    grid.className = "testing-grid";

    room.hotspots.forEach((hotspot) => {
        const card = createTestingCard(
            hotspot,
            onInteraction
        );

        grid.append(card);
    });

    panel.append(grid);

    container.append(panel);
}

function createTestingCard(hotspot, onInteraction) {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "testing-card";

    const heading = document.createElement("strong");
    heading.textContent = hotspot.label;

    const category = document.createElement("span");
    category.className = "testing-category";

    const status = document.createElement("span");
    status.className = "testing-status";

    switch (hotspot.type) {
        case "exhibit":
            configureExhibit(
                button,
                category,
                status,
                hotspot.exhibit
            );
            break;

        case "navigation":
            configureNavigation(
                button,
                category,
                status,
                hotspot.target
            );
            break;

        case "opening":
            category.textContent = "Opening Discovery";
            status.textContent = "Interact";
            break;

        case "reflection":
            category.textContent = "Final Reflection";
            status.textContent = "Available";
            break;

        default:
            category.textContent = "Interaction";
            status.textContent = "Available";
    }

    button.append(heading, category, status);

    button.addEventListener("click", () => {
        onInteraction(hotspot);
    });

    return button;
}

function configureExhibit(
    button,
    category,
    status,
    exhibit
) {
    category.textContent = exhibit.required
        ? "Required Exhibit"
        : "Bonus Exhibit";

    if (!exhibit.required) {
        status.textContent = "Available";
        return;
    }

    const completed = isExhibitComplete(
        exhibit.gallery,
        exhibit.id
    );

    status.textContent = completed
        ? "Completed"
        : "Not completed";

    if (completed) {
        button.classList.add("completed");
    }
}

function configureNavigation(
    button,
    category,
    status,
    roomId
) {
    category.textContent = "Navigation";

    const unlocked = isRoomUnlocked(roomId);

    status.textContent = unlocked
        ? "Unlocked"
        : "Locked";

    if (!unlocked) {
        button.classList.add("locked");
    }
}