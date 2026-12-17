/**
 * starts the game and handles screens and player interactions.
 */

import { animateArtifactReveal } from "./components/celebrations.js";
import { initializeNavigation, navigateTo } from "./core/navigation.js";
import { initializeExhibit, openExhibit } from "./components/exhibit.js";
import { setHotspotDebug } from "./core/hotspots.js";
import { getArtifact } from "./data/artifacts.js";

import {
  refreshTestingPanel,
  preloadBackgrounds,
  queueLobbyUnlock,
  revealLobbyUnlock,
} from "./core/scene.js";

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
let pendingArtifact = null;
let artifactAnimating = false;

document.addEventListener("artifact-earned", (event) => {
  pendingArtifact = event.detail.artifact;

  if (event.detail.final) {
    queueLobbyUnlock();
  }
});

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
      ...state.settings,
    };
  });
}

function initializeAudio() {
  document.addEventListener(
    "click",
    () => {
      unlockAudio();
    },
    { capture: true },
  );
}

function showMainMenu() {
  museum.hidden = true;
  menuScreen.hidden = false;

  renderMainMenu(menuContent, showMuseum, showMuseum);

  changeMusic("menu");
}

function showMuseum() {
  menuScreen.hidden = true;
  museum.hidden = false;

  initializeNavigation(handleInteraction);

  updateProgressTracker();

  setHotspotDebug(false);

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
    required: false,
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

  if (!exhibitDialog.open && !artifactAnimating) {
    void revealLobbyUnlock();
  }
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
    onRestartJourney: restartJourney,
  });
}

function returnToMainMenu() {
  if (!saveProgress()) {
    window.alert("Unable to save your progress. Please try again.");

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
    onRestartJourney: restartJourney,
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
      "Unable to save the new journey. Your previous progress has been restored.",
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

    case "artifact-review": {
      const artifact = getArtifact(hotspot.target);

      if (artifact && getState().artifacts.includes(artifact.id)) {
        playSound("click");

        openExhibit({
          title: artifact.name,
          description: artifact.description,
          image: artifact.image,
          required: false,
        });
      }

      break;
    }

    case "reflection":
      playSound("click");
      handleFinalReflection();
      break;

    default:
      console.warn("Unknown hotspot type:", hotspot.type);
  }
}

async function handleDialogClose() {
  if (artifactAnimating) return;

  if (pendingArtifact && !museum.hidden) {
    const artifact = pendingArtifact;
    pendingArtifact = null;
    artifactAnimating = true;

    try {
      await animateArtifactReveal(artifact);
    } catch (error) {
      console.warn("Artifact animation unavailable:", error);
    } finally {
      artifactAnimating = false;
    }
  }

  updateProgressTracker();

  if (museum.hidden) return;

  refreshTestingPanel();
  void revealLobbyUnlock();

  const currentRoom = getState().currentRoom;

  if (activeMusic === "ending" && currentRoom === "opening") {
    if (exhibitDialog.open) return;
  }

  if (activeMusic !== currentRoom) {
    changeMusic(currentRoom);
  }
}

function initializeApp() {
  void preloadBackgrounds();
  loadProgress();

  initializeSettings();

  restoreExistingJourney();

  initializeExhibit();

  initializeAudio();

  journalButton.addEventListener("click", handleJournal);
  mapButton.addEventListener("click", handleMap);
  settingsButton.addEventListener("click", handleSettings);

  exhibitDialog.addEventListener("close", handleDialogClose);

  showMainMenu();
}

initializeApp();

// require landscape on mobile devices

// require landscape and fullscreen on mobile devices

const orientationDialog = document.getElementById("orientation-dialog");
const fullscreenDialog = document.getElementById("fullscreen-dialog");

const enterFullscreenButton = document.getElementById("enter-fullscreen");
const fullscreenContinue = document.getElementById("fullscreen-continue");
const fullscreenMessage = document.getElementById("fullscreen-message");

const portraitMode = window.matchMedia(
  "(screen) and (orientation: portrait) and (pointer: coarse), " +
    "screen and (orientation: portrait) and (max-width: 767px)",
);

const mobileMode = window.matchMedia("screen and (pointer: coarse)");

let fullscreenBypassed = false;
let isPrinting = false;

function closeDisplayDialog(dialog) {
  if (dialog.open) {
    dialog.close();
  }
}

function checkDisplayMode() {
  if (isPrinting) {
    closeDisplayDialog(orientationDialog);
    closeDisplayDialog(fullscreenDialog);
    return;
  }

  if (portraitMode.matches) {
    closeDisplayDialog(fullscreenDialog);

    if (!orientationDialog.open) {
      orientationDialog.showModal();
    }

    return;
  }

  closeDisplayDialog(orientationDialog);

  const requiresFullscreen =
    mobileMode.matches &&
    document.fullscreenEnabled &&
    typeof document.documentElement.requestFullscreen === "function" &&
    !document.fullscreenElement &&
    !fullscreenBypassed;

  if (requiresFullscreen) {
    if (!fullscreenDialog.open) {
      fullscreenDialog.showModal();
    }
  } else {
    closeDisplayDialog(fullscreenDialog);
  }
}

enterFullscreenButton.addEventListener("click", async () => {
  try {
    await document.documentElement.requestFullscreen();

    checkDisplayMode();
  } catch {
    fullscreenMessage.textContent =
      "Fullscreen is unavailable. Try another browser or continue without it.";

    fullscreenContinue.hidden = false;
  }
});

fullscreenContinue.addEventListener("click", () => {
  fullscreenBypassed = true;

  checkDisplayMode();
});

orientationDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
});

fullscreenDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
});

portraitMode.addEventListener("change", checkDisplayMode);
mobileMode.addEventListener("change", checkDisplayMode);

document.addEventListener("fullscreenchange", checkDisplayMode);

window.addEventListener("beforeprint", () => {
  isPrinting = true;
  checkDisplayMode();
});

window.addEventListener("afterprint", () => {
  isPrinting = false;
  checkDisplayMode();
});

checkDisplayMode();
