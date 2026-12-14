/**
 * displays the museum map, room access, and gallery progress.
 */

import { getCurrentRoom } from "../core/scene.js";
import {
    isRoomUnlocked,
    isGalleryComplete,
    getGalleryProgress,
    isOpeningComplete
} from "../core/progress.js";
import { getState } from "../core/state.js";

const dialog = document.getElementById("exhibit-dialog");
const title = document.getElementById("exhibit-title");
const content = document.getElementById("exhibit-content");

const locations = [
    {
        id: "opening",
        name: "Before the Journey",
        description: "Opening Bedroom"
    },
    {
        id: "lobby",
        name: "Central Gallery Hall",
        description: "Museum Hub"
    },
    {
        id: "material",
        name: "The Room of Keepsakes",
        description: "Material Self"
    },
    {
        id: "spiritual",
        name: "The Garden of Values",
        description: "Spiritual Self"
    },
    {
        id: "filipino",
        name: "The House of Roots",
        description: "Filipino Identity"
    },
    {
        id: "meaning",
        name: "The Path of Purpose",
        description: "Meaning of Life"
    },
    {
        id: "growth",
        name: "The Study of Growth",
        description: "Personal Development"
    },
    {
        id: "reflection",
        name: "The Room of Becoming",
        description: "Final Reflection"
    }
];

export function openMap(onNavigate) {
    title.textContent = "Museum Map";

    content.replaceChildren();

    const state = getState();
    const currentRoom = getCurrentRoom();

    const introduction = document.createElement("p");

    introduction.textContent =
        "Explore the museum, track your discoveries, and travel to unlocked rooms.";

    const tracker = document.createElement("p");
    tracker.className = "map-progress";

    tracker.textContent =
        `Artifacts collected: ${state.artifacts.length}/5`;

    const map = document.createElement("div");
    map.className = "museum-map";

    locations.forEach((location) => {
        const card = createLocation(
            location,
            currentRoom,
            onNavigate
        );

        map.append(card);
    });

    content.append(introduction, tracker, map);

    if (!dialog.open) {
        dialog.showModal();
    }
}

function createLocation(location, currentRoom, onNavigate) {
    const unlocked = isRoomUnlocked(location.id);
    const isCurrent = currentRoom === location.id;
    const status = getLocationStatus(location.id);

    const button = document.createElement("button");

    button.type = "button";
    button.className = "map-location";
    button.dataset.room = location.id;
    button.disabled = !unlocked || isCurrent;

    if (!unlocked) {
        button.classList.add("locked");
    }

    if (isCurrent) {
        button.classList.add("current");
    }

    if (status.completed) {
        button.classList.add("completed");
    }

    const name = document.createElement("strong");
    name.textContent = location.name;

    const description = document.createElement("span");
    description.className = "map-location-description";
    description.textContent = location.description;

    const indicator = document.createElement("span");
    indicator.className = "map-location-status";

    if (isCurrent) {
        indicator.textContent = "You are here";
        button.setAttribute("aria-current", "location");
    } else if (!unlocked) {
        indicator.textContent = "Locked";
    } else {
        indicator.textContent = status.label;
    }

    button.append(name, description, indicator);

    button.addEventListener("click", () => {
        if (!isRoomUnlocked(location.id)) return;

        if (typeof onNavigate === "function") {
            dialog.close();
            onNavigate(location.id);
        }
    });

    return button;
}

function getLocationStatus(roomId) {
    const state = getState();

    if (roomId === "opening") {
        const completed = isOpeningComplete();

        return {
            completed,
            label: completed ? "Completed" : "In Progress"
        };
    }

    if (roomId === "lobby") {
        return {
            completed: false,
            label: "Available"
        };
    }

    if (roomId === "reflection") {
        return {
            completed: state.journeyCompleted,
            label: state.journeyCompleted
                ? "Completed"
                : "Available"
        };
    }

    const progress = getGalleryProgress(roomId);
    const completed = isGalleryComplete(roomId);

    return {
        completed,
        label: completed
            ? "Completed"
            : `${progress.completed}/${progress.total} Exhibits`
    };
}