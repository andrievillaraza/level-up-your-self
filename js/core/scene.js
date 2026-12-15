/**
 * renders museum rooms and manages the active scene.
 */

import { rooms } from "../data/rooms.js";

import { renderHotspots, clearHotspots } from "./hotspots.js";

import { renderTestingPanel } from "../components/testing-panel.js";

const roomName = document.getElementById("room-name");
const background = document.getElementById("scene-background");
const hotspots = document.getElementById("hotspots");
const scene = document.getElementById("scene");

const openingMessage = document.createElement("p");

openingMessage.id = "opening-message";
openingMessage.textContent =
  "Before you understand the world, you must first understand yourself.";

openingMessage.hidden = true;

scene.append(openingMessage);

let currentRoom = null;
let interactionHandler = null;

let testingMode = true;

export function renderScene(roomId, onInteraction) {
  const room = rooms[roomId];

  if (!room) {
    console.warn("Unknown room:", roomId);
    return false;
  }

  currentRoom = roomId;
  interactionHandler = onInteraction;

  roomName.textContent = room.name;

  openingMessage.hidden = roomId !== "opening";

  clearHotspots();

  if (testingMode) {
    background.hidden = true;

    hotspots.classList.add("testing-mode");

    renderTestingPanel(hotspots, roomId, interactionHandler);
  } else {
    background.hidden = false;

    hotspots.classList.remove("testing-mode");

    background.src = room.background;
    background.alt = room.name;

    renderHotspots(room.hotspots, interactionHandler);
  }

  return true;
}

export function refreshTestingPanel() {
    if (!testingMode || !currentRoom) return;

    renderTestingPanel(
        hotspots,
        currentRoom,
        interactionHandler
    );
}

export function setTestingMode(enabled) {
  testingMode = Boolean(enabled);

  if (currentRoom) {
    renderScene(currentRoom, interactionHandler);
  }
}

export function isTestingMode() {
  return testingMode;
}

export function getCurrentRoom() {
  return currentRoom;
}
