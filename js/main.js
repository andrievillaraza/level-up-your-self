/**
 * starts the game and handles screens and player interactions.
 */

import { initializeNavigation, navigateTo } from "./core/navigation.js";
import { initializeExhibit, openExhibit } from "./components/exhibit.js";
import { setHotspotDebug } from "./core/hotspots.js";
import { loadProgress, saveProgress } from "./core/storage.js";
import { getState, updateState, resetState } from "./core/state.js";
import { renderProgressTracker } from "./components/progress-tracker.js";
import { openOpeningObject } from "./components/opening.js";
import { renderMainMenu } from "./components/menu.js";
import { openJournal } from "./components/journal.js";
import { openFinalReflection } from "./components/final-reflection.js";
import { openSelfMap } from "./components/self-map.js";
import { openEnding } from "./components/ending.js";
import { openMap } from "./components/map.js";
import { openSettings } from "./components/settings.js";
import { isRoomUnlocked, isOpeningComplete } from "./core/progress.js";
import { unlockAudio, playMusic, playSound } from "./core/audio.js";

const menuScreen = document.getElementById("menu-screen");
const menuContent = document.getElementById("menu-content");
const museum = document.getElementById("museum");
const progressTracker = document.getElementById("progress-tracker");
const exhibitDialog = document.getElementById("exhibit-dialog");
const journalButton = document.getElementById("journal-button");
const mapButton = document.getElementById("map-button");
const settingsButton = document.getElementById("settings-button");

let activeMusic = "menu";

function updateProgressTracker() {
    renderProgressTracker(progressTracker);
}

function changeMusic(roomId) {
    activeMusic = roomId;
    playMusic(roomId);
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

function initializeSettings() {
    updateState((state) => {
        state.settings = {
            musicEnabled: true,
            soundEnabled: true,
            musicVolume: 0.4,
            soundVolume: 0.7,
            ...state.settings
        };
    });
}

function initializeAudio() {
    document.addEventListener("click", () => {
        unlockAudio();
        playMusic(activeMusic);
    }, { once: true, capture: true });
}

function showMainMenu() {
    museum.hidden = true;
    menuScreen.hidden = false;

    renderMainMenu(
        menuContent,
        showMuseum,
        showMuseum
    );

    changeMusic("menu");
}

function showMuseum() {
    menuScreen.hidden = true;
    museum.hidden = false;

    initializeNavigation(handleInteraction);

    updateProgressTracker();

    setHotspotDebug(true);

    changeMusic(getState().currentRoom);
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
        playSound("incorrect");

        showLockedRoom(roomId);
        return;
    }

    navigateTo(roomId);

    const currentRoom = getState().currentRoom;

    if (currentRoom === roomId) {
        playSound("door");
        changeMusic(currentRoom);
    }

    updateProgressTracker();
}

function handleJournal() {
    playSound("journal");

    openJournal();
}

function handleMap() {
    playSound("click");

    openMap(handleNavigation);
}

function handleSettings() {
    playSound("click");

    openSettings({
        onMainMenu: returnToMainMenu,
        onRestartJourney: restartJourney
    });
}

function returnToMainMenu() {
    if (!saveProgress()) {
        window.alert(
            "Unable to save your progress. Please try again."
        );

        return;
    }

    exhibitDialog.close();

    showMainMenu();
}

function handleSelfMap() {
    openSelfMap(showEndingScene);
}

function showEndingScene() {
    if (!getState().journeyCompleted) return;

    exhibitDialog.close();

    navigateTo("opening");

    updateProgressTracker();

    openEnding({
        onReviewJournal: handleJournal,
        onRevisitGalleries: revisitGalleries,
        onRestartJourney: restartJourney
    });

    changeMusic("ending");

    playSound("complete");
}

function revisitGalleries() {
    exhibitDialog.close();

    handleNavigation("lobby");
}

function restartJourney() {
    const previousState = getState();

    resetState();

    updateState((state) => {
        state.journeyStarted = true;
        state.currentRoom = "opening";
        state.settings = previousState.settings;
    });

    if (!saveProgress()) {
        updateState((state) => {
            Object.assign(state, previousState);
        });

        window.alert(
            "Unable to save the new journey. Your previous progress has been restored."
        );

        return;
    }

    exhibitDialog.close();

    showMuseum();
}

function handleFinalReflection() {
    if (!isRoomUnlocked("reflection")) {
        showLockedRoom("reflection");
        return;
    }

    if (getState().journeyCompleted) {
        showCompletedReflectionOptions();
        return;
    }

    openFinalReflection(handleSelfMap);
}

function showCompletedReflectionOptions() {
    const title = document.getElementById("exhibit-title");
    const content = document.getElementById("exhibit-content");

    title.textContent = "The Room of Becoming";

    content.replaceChildren();

    const message = document.createElement("p");

    message.textContent =
        "You have completed your final reflection. You may revisit your Self Map or revise your discoveries.";

    const actions = document.createElement("div");
    actions.className = "self-map-actions";

    const viewButton = document.createElement("button");

    viewButton.type = "button";
    viewButton.textContent = "View My Self Map";
    viewButton.addEventListener("click", handleSelfMap);

    const reviseButton = document.createElement("button");

    reviseButton.type = "button";
    reviseButton.textContent = "Revise My Reflection";

    reviseButton.addEventListener("click", () => {
        openFinalReflection(handleSelfMap);
    });

    actions.append(viewButton, reviseButton);

    content.append(message, actions);

    if (!exhibitDialog.open) {
        exhibitDialog.showModal();
    }
}

function handleInteraction(hotspot) {
    switch (hotspot.type) {
        case "navigation":
            handleNavigation(hotspot.target);
            break;

        case "exhibit":
            playSound("click");
            openExhibit(hotspot.exhibit);
            break;

        case "opening":
            playSound("click");
            openOpeningObject(hotspot.target);
            break;

        case "reflection":
            playSound("click");
            handleFinalReflection();
            break;

        default:
            console.warn("Unknown hotspot type:", hotspot.type);
    }
}

function handleDialogClose() {
    updateProgressTracker();

    if (museum.hidden) return;

    const currentRoom = getState().currentRoom;

    if (activeMusic === "ending" && currentRoom === "opening") {
        if (exhibitDialog.open) return;
    }

    if (activeMusic !== currentRoom) {
        changeMusic(currentRoom);
    }
}

function initializeApp() {
    loadProgress();

    initializeSettings();

    restoreExistingJourney();

    initializeExhibit();

    initializeAudio();

    journalButton.addEventListener("click", handleJournal);
    mapButton.addEventListener("click", handleMap);
    settingsButton.addEventListener("click", handleSettings);

    exhibitDialog.addEventListener(
        "close",
        handleDialogClose
    );

    showMainMenu();
}

initializeApp();