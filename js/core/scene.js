/** manages scene rendering and displays room backgrounds. */

import { rooms } from "../data/rooms.js";
import { renderHotspots, clearHotspots } from "./hotspots.js";

let currentRoom = null;

const roomName = document.getElementById("room-name");
const background = document.getElementById("scene-background");

export function renderScene(roomId, onInteract) {
    const room = rooms[roomId];

    if (!room) {
        console.error(`Room not found: ${roomId}`);
        return false;
    }

    clearHotspots();

    currentRoom = roomId;

    roomName.textContent = room.name;
    background.src = room.background;
    background.alt = `${room.name} interior`;

    renderHotspots(room.hotspots, onInteract);

    return true;
}

export function getCurrentRoom() {
    return currentRoom;
}