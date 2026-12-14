/**
 * manages room navigation, navigation history, and room access.
 */

import { initialRoom } from "../data/rooms.js";
import { renderScene, getCurrentRoom } from "./scene.js";
import { getState, updateState } from "./state.js";
import { saveProgress } from "./storage.js";
import { isRoomUnlocked } from "./progress.js";

const history = [];

let interactionHandler = null;

function saveRoom(roomId) {
    updateState((state) => {
        state.currentRoom = roomId;
    });

    saveProgress();
}

export function initializeNavigation(onInteraction) {
    interactionHandler = onInteraction;

    history.length = 0;

    let roomId = getState().currentRoom;

    if (!isRoomUnlocked(roomId)) {
        roomId = initialRoom;
    }

    if (!renderScene(roomId, interactionHandler)) {
        roomId = initialRoom;

        if (!renderScene(roomId, interactionHandler)) {
            return false;
        }
    }

    saveRoom(roomId);

    return true;
}

export function navigateTo(roomId) {
    if (!isRoomUnlocked(roomId)) {
        return false;
    }

    const previousRoom = getCurrentRoom();

    if (previousRoom === roomId) {
        return false;
    }

    if (!renderScene(roomId, interactionHandler)) {
        return false;
    }

    if (previousRoom) {
        history.push(previousRoom);
    }

    saveRoom(roomId);

    return true;
}

export function goBack() {
    while (history.length > 0) {
        const previousRoom = history.pop();

        if (!isRoomUnlocked(previousRoom)) {
            continue;
        }

        if (renderScene(previousRoom, interactionHandler)) {
            saveRoom(previousRoom);

            return true;
        }
    }

    return false;
}

export function returnToLobby() {
    if (!isRoomUnlocked("lobby")) {
        return false;
    }

    if (!renderScene("lobby", interactionHandler)) {
        return false;
    }

    history.length = 0;

    saveRoom("lobby");

    return true;
}

export function canGoBack() {
    return history.some((roomId) => isRoomUnlocked(roomId));
}