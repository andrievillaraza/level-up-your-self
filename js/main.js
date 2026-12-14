/**
 * starts the game and handles screens and player interactions.
 */

import { initializeNavigation, navigateTo } from "./core/navigation.js";
import { initializeExhibit, openExhibit } from "./components/exhibit.js";
import { setHotspotDebug } from "./core/hotspots.js";
import { loadProgress, saveProgress } from "./core/storage.js";
import { getState, updateState } from "./core/state.js";
import { renderProgressTracker } from "./components/progress-tracker.js";
import { openOpeningObject } from "./components/opening.js";
import { renderMainMenu } from "./components/menu.js";
import { openJournal } from "./components/journal.js";
import { isRoomUnlocked, isOpeningComplete } from "./core/progress.js";

const menuScreen = document.getElementById("menu-screen");
const menuContent = document.getElementById("menu-content");
const museum = document.getElementById("museum");
const progressTracker = document.getElementById("progress-tracker");
const exhibitDialog = document.getElementById("exhibit-dialog");
const journalButton = document.getElementById("journal-button");

function updateProgressTracker() {
    renderProgressTracker(progressTracker);
}

function restoreExistingJourney() {
    const state = getState();

    const hasProgress =
        state.artifacts.length > 0 ||
        Object.keys(state.answers).length > 0 ||
        Object.keys(state.reflections).length > 0 ||
        Object.values(state.opening).some(Boolean);

    if (hasProgress && !state.journeyStarted) {
        updateState((state) => {
            state.journeyStarted = true;
        });

        saveProgress();
    }
}

function showMainMenu() {
    museum.hidden = true;
    menuScreen.hidden = false;

    renderMainMenu(
        menuContent,
        showMuseum,
        showMuseum
    );
}

function showMuseum() {
    menuScreen.hidden = true;
    museum.hidden = false;

    initializeNavigation(handleInteraction);

    updateProgressTracker();

    setHotspotDebug(true);
}

function showLockedRoom(roomId) {
    let message;

    if (!isOpeningComplete()) {
        message =
            "Complete your discoveries in the mirror, wardrobe, and journal before leaving the bedroom.";
    } else if (roomId === "reflection") {
        message =
            "Collect all five gallery artifacts to unlock the Room of Becoming.";
    } else {
        message = "This room is not yet accessible.";
    }

    openExhibit({
        title: "Door Locked",
        description: message,
        required: false
    });
}

function handleNavigation(roomId) {
    if (!isRoomUnlocked(roomId)) {
        showLockedRoom(roomId);
        return;
    }

    navigateTo(roomId);

    updateProgressTracker();
}

function handleInteraction(hotspot) {
    switch (hotspot.type) {
        case "navigation":
            handleNavigation(hotspot.target);
            break;

        case "exhibit":
            openExhibit(hotspot.exhibit);
            break;

        case "opening":
            openOpeningObject(hotspot.target);
            break;

        default:
            console.warn("Unknown hotspot type:", hotspot.type);
    }
}

function initializeApp() {
    loadProgress();

    restoreExistingJourney();

    initializeExhibit();

    journalButton.addEventListener("click", openJournal);

    exhibitDialog.addEventListener(
        "close",
        updateProgressTracker
    );

    showMainMenu();
}

initializeApp();