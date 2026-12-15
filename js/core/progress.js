/** manages exhibit completion, artifact collection, and room unlocking. */

import { getState, updateState, replaceState } from "./state.js";
import { saveProgress } from "./storage.js";

const galleryRequirements = {
    material: {
        exhibits: ["family-photo", "backpack", "keepsake-box"],
        artifact: "memory-locket"
    },
    spiritual: {
        exhibits: ["lantern", "compass", "heart"],
        artifact: "light-of-conscience"
    },
    filipino: {
        exhibits: ["parol", "bayanihan", "regional-textile"],
        artifact: "emblem-of-identity"
    },
    meaning: {
        exhibits: ["pathway", "star", "bridge"],
        artifact: "pathfinders-stone"
    },
    growth: {
        exhibits: ["notebook", "growing-plant", "goal-board"],
        artifact: "badge-of-growth"
    }
};

export function completeOpeningObject(objectId) {
    const previousState = getState();

    if (!Object.hasOwn(previousState.opening, objectId)) {
        return false;
    }

    updateState((state) => {
        state.opening[objectId] = true;
    });

    if (!saveProgress()) {
        replaceState(previousState);
        return false;
    }

    return true;
}

export function isOpeningComplete() {
    const { opening } = getState();

    return Object.values(opening).every(Boolean);
}

export function completeExhibit(galleryId, exhibitId) {
    const requirements = galleryRequirements[galleryId];

    if (!requirements || !requirements.exhibits.includes(exhibitId)) {
        return false;
    }

    const previousState = getState();

    updateState((state) => {
        const gallery = state.galleries[galleryId];

        if (!gallery.completedExhibits.includes(exhibitId)) {
            gallery.completedExhibits.push(exhibitId);
        }

        const completed = requirements.exhibits.every((id) =>
            gallery.completedExhibits.includes(id)
        );

        if (completed) {
            gallery.completed = true;

            if (!state.artifacts.includes(requirements.artifact)) {
                state.artifacts.push(requirements.artifact);
            }
        }
    });

    if (!saveProgress()) {
        replaceState(previousState);
        return false;
    }

    return true;
}

export function isExhibitComplete(galleryId, exhibitId) {
    const state = getState();

    return state.galleries[galleryId]
        ?.completedExhibits.includes(exhibitId) ?? false;
}

export function isGalleryComplete(galleryId) {
    const state = getState();

    return state.galleries[galleryId]?.completed ?? false;
}

export function getGalleryProgress(galleryId) {
    const state = getState();
    const requirements = galleryRequirements[galleryId];

    if (!requirements) {
        return null;
    }

    return {
        completed: state.galleries[galleryId].completedExhibits.length,
        total: requirements.exhibits.length
    };
}

export function getOverallProgress() {
    const state = getState();
    const total = Object.keys(galleryRequirements).length;

    return {
        completed: state.artifacts.length,
        total,
        percentage: (state.artifacts.length / total) * 100
    };
}

export function areAllGalleriesComplete() {
    return Object.keys(galleryRequirements).every(isGalleryComplete);
}

export function isRoomUnlocked(roomId) {
    switch (roomId) {
        case "menu":
        case "opening":
            return true;

        case "lobby":
            return isOpeningComplete();

        case "material":
        case "spiritual":
        case "filipino":
        case "meaning":
        case "growth":
            return isOpeningComplete();

        case "reflection":
            return isOpeningComplete() && areAllGalleriesComplete();

        default:
            return false;
    }
}