import { initialRoom } from "../data/rooms.js";
import { renderScene, getCurrentRoom } from "./scene.js";

const history = [];

let interactionHandler = null;

export function initializeNavigation(onInteract) {
    interactionHandler = onInteract;
    history.length = 0;

    renderScene(initialRoom, interactionHandler);
}

export function navigateTo(roomId) {
    const previousRoom = getCurrentRoom();

    if (previousRoom === roomId) {
        return false;
    }

    if (!renderScene(roomId, interactionHandler)) {
        return false;
    }

    if (previousRoom !== null) {
        history.push(previousRoom);
    }

    return true;
}

export function goBack() {
    if (history.length === 0) {
        return false;
    }

    const previousRoom = history[history.length - 1];

    if (!renderScene(previousRoom, interactionHandler)) {
        return false;
    }

    history.pop();

    return true;
}

export function returnToLobby() {
    if (renderScene(initialRoom, interactionHandler)) {
        history.length = 0;
        return true;
    }

    return false;
}

export function canGoBack() {
    return history.length > 0;
}