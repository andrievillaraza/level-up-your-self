/**
 * renders museum rooms, manages the active scene,
 * and displays a loading indicator for room backgrounds.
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

const loadingIndicator = document.createElement("div");
loadingIndicator.id = "scene-loading";
loadingIndicator.hidden = true;
loadingIndicator.setAttribute("role", "status");

const hourglass = document.createElement("div");
hourglass.className = "loading-hourglass";
hourglass.setAttribute("aria-hidden", "true");

const loadingText = document.createElement("p");
loadingText.textContent = "Loading room...";

loadingIndicator.append(hourglass, loadingText);
scene.append(loadingIndicator);

let currentRoom = null;
let interactionHandler = null;

let testingMode = true;
let loadingRequest = 0;
let loadingTimer = null;

function resetHotspotLayout() {
  hotspots.style.removeProperty("inset");
  hotspots.style.removeProperty("left");
  hotspots.style.removeProperty("top");
  hotspots.style.removeProperty("width");
  hotspots.style.removeProperty("height");
}

function updateHotspotLayout() {
  if (testingMode) {
    resetHotspotLayout();
    return;
  }

  const sceneWidth = scene.clientWidth;
  const sceneHeight = scene.clientHeight;

  const imageWidth = background.naturalWidth;
  const imageHeight = background.naturalHeight;

  if (
    !sceneWidth ||
    !sceneHeight ||
    !imageWidth ||
    !imageHeight ||
    background.hidden
  ) {
    resetHotspotLayout();
    return;
  }

  const fit = getComputedStyle(background).objectFit;

  const scale =
    fit === "cover"
      ? Math.max(sceneWidth / imageWidth, sceneHeight / imageHeight)
      : Math.min(sceneWidth / imageWidth, sceneHeight / imageHeight);

  const width = imageWidth * scale;
  const height = imageHeight * scale;

  const left = (sceneWidth - width) / 2;
  const top = (sceneHeight - height) / 2;

  hotspots.style.inset = "auto";
  hotspots.style.left = `${left}px`;
  hotspots.style.top = `${top}px`;
  hotspots.style.width = `${width}px`;
  hotspots.style.height = `${height}px`;
}

background.addEventListener("load", updateHotspotLayout);

background.addEventListener("error", resetHotspotLayout);

const sceneResizeObserver = new ResizeObserver(updateHotspotLayout);

sceneResizeObserver.observe(scene);

window.addEventListener("resize", updateHotspotLayout);

function hideLoadingIndicator() {
  clearTimeout(loadingTimer);
  loadingTimer = null;
  loadingIndicator.hidden = true;
}

function loadRoomBackground(room) {
  const request = ++loadingRequest;

  hideLoadingIndicator();

  background.hidden = false;
  background.alt = room.name;

  if (!room.background) {
    background.removeAttribute("src");
    background.hidden = true;
    return;
  }

  background.src = room.background;

  if (background.complete) {
    return;
  }

  loadingTimer = setTimeout(() => {
    if (request === loadingRequest && !testingMode) {
      loadingIndicator.hidden = false;
    }
  }, 150);

  background
    .decode()
    .catch(() => {
      // allow navigation when a background cannot be loaded
    })
    .finally(() => {
      if (request === loadingRequest) {
        hideLoadingIndicator();
      }
    });
}

export function renderScene(roomId, onInteraction) {
  const room = rooms[roomId];

  if (!room) {
    console.warn("Unknown room:", roomId);
    return false;
  }

  const roomChanged = currentRoom !== roomId;

  currentRoom = roomId;
  interactionHandler = onInteraction;

  roomName.textContent = room.name;

  openingMessage.hidden = roomId !== "opening";

  clearHotspots();

  if (testingMode) {
    loadingRequest++;
    hideLoadingIndicator();

    resetHotspotLayout();

    background.hidden = true;

    hotspots.classList.add("testing-mode");

    renderTestingPanel(hotspots, roomId, interactionHandler);
  } else {
    hotspots.classList.remove("testing-mode");

    resetHotspotLayout();

    loadRoomBackground(room);

    renderHotspots(room.hotspots, interactionHandler);

    updateHotspotLayout();
  }

  if (roomChanged) {
    scene.classList.remove("room-entering");

    void scene.offsetWidth;

    scene.classList.add("room-entering");
  }

  return true;
}

export function refreshTestingPanel() {
  if (!currentRoom || !interactionHandler) {
    return;
  }

  if (testingMode) {
    renderTestingPanel(hotspots, currentRoom, interactionHandler);
  } else {
    const room = rooms[currentRoom];

    if (room) {
      renderHotspots(room.hotspots, interactionHandler);
    }
  }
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

export function preloadBackgrounds() {
  const sources = new Set(
    Object.values(rooms)
      .map((room) => room.background)
      .filter(Boolean),
  );

  return Promise.allSettled(
    [...sources].map((source) => {
      return new Promise((resolve, reject) => {
        const image = new Image();

        image.onload = () => resolve(source);
        image.onerror = () => reject(source);

        image.src = source;
      });
    }),
  );
}
