/**
 * displays the main menu and handles journey options.
 */

import { getState, updateState, resetState } from "../core/state.js";
import { saveProgress } from "../core/storage.js";
import { playSound } from "../core/audio.js";
import { openGuide } from "./guide.js";

export function renderMainMenu(container, onStart, onContinue) {
  container.replaceChildren();

  const state = getState();

  const menu = document.createElement("div");
  menu.className = "main-menu";

  const logo = document.createElement("img");
  logo.className = "menu-logo";
  logo.alt = "";
  logo.width = 128;
  logo.height = 128;
  logo.draggable = false;
  logo.src = "./assets/icons/logo.png";

  logo.addEventListener(
    "error",
    () => {
      logo.remove();
    },
    { once: true },
  );

  const title = document.createElement("h1");
  title.textContent = "Level Up Your Self";

  const subtitle = document.createElement("p");
  subtitle.className = "menu-subtitle";
  subtitle.textContent = "A Journey of Self-Discovery";

  const actions = document.createElement("div");
  actions.className = "menu-actions";

  function createButton(label, action) {
    const button = document.createElement("button");

    button.type = "button";
    button.textContent = label;

    if (label === "Start Journey" || label === "Continue Journey") {
      button.classList.add("button-primary");
    } else if (label === "Restart Journey") {
      button.classList.add("button-danger");
    }

    button.addEventListener("click", () => {
      playSound("click");
      action();
    });

    actions.append(button);
  }

  if (state.journeyStarted) {
    createButton("Continue Journey", () => {
      onContinue();
    });

    createButton("Restart Journey", () => {
      const confirmed = window.confirm(
        "Starting a new journey will erase your saved progress. Do you want to continue?",
      );

      if (confirmed) {
        startNewJourney(onStart);
      }
    });
  } else {
    createButton("Start Journey", () => {
      startNewJourney(onStart);
    });
  }

  createButton("How to Play", openGuide);
  createButton("About Project", showAboutProject);

  menu.append(logo, title, subtitle, actions);

  container.append(menu);
}

function startNewJourney(onStart) {
  const previousState = getState();

  resetState();

  updateState((state) => {
    state.settings = previousState.settings;
  });

  updateState((state) => {
    state.journeyStarted = true;
    state.currentRoom = "opening";
  });

  if (!saveProgress()) {
    updateState((state) => {
      Object.assign(state, previousState);
    });

    window.alert(
      "Unable to start a new journey. Your previous progress has been restored.",
    );

    return;
  }

  onStart();
  openGuide();
}

function showAboutProject() {
  const dialog = document.getElementById("exhibit-dialog");
  const title = document.getElementById("exhibit-title");
  const content = document.getElementById("exhibit-content");

  title.textContent = "About the Project";

  content.replaceChildren();

  const description = document.createElement("p");

  description.textContent = "content here pare";

  const purpose = document.createElement("p");

  purpose.textContent = "content here pare";

  const course = document.createElement("p");

  course.textContent = "content here pare";

  content.append(description, purpose, course);

  if (!dialog.open) {
    dialog.showModal();
  }
}
