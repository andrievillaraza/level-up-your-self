/**
 * manages player settings, audio preferences, and journey options.
 */

import { getState, updateState } from "../core/state.js";
import { saveProgress } from "../core/storage.js";
import { applyAudioSettings, playSound } from "../core/audio.js";
import { createIcon, setButtonIcon } from "./icons.js";
import { openGuide } from "./guide.js";

const dialog = document.getElementById("exhibit-dialog");
const title = document.getElementById("exhibit-title");
const content = document.getElementById("exhibit-content");

export function openSettings({ onMainMenu, onRestartJourney }) {
  title.textContent = "Settings";

  content.replaceChildren();

  const container = document.createElement("div");
  container.className = "settings-content";

  const feedback = document.createElement("p");
  feedback.className = "settings-feedback";
  feedback.setAttribute("aria-live", "polite");

  const audioSection = createSection("Audio");

  appendAudioControl(
    audioSection,
    "Background Music",
    "musicEnabled",
    "musicVolume",
    0.4,
    feedback,
  );

  appendAudioControl(
    audioSection,
    "Sound Effects",
    "soundEnabled",
    "soundVolume",
    0.7,
    feedback,
  );

  const helpSection = createSection("Help");

  appendButton(helpSection, "How to Play", openGuide);

  const journeySection = createSection("Journey");

  appendButton(journeySection, "Return to Main Menu", () => {
    if (typeof onMainMenu === "function") {
      onMainMenu();
    }
  });

  appendButton(journeySection, "Restart Journey", () => {
    const confirmed = window.confirm(
      "Starting a new journey will erase your current discoveries, reflections, and artifacts. Do you want to continue?",
    );

    if (confirmed && typeof onRestartJourney === "function") {
      onRestartJourney();
    }
  });

  const note = document.createElement("p");
  note.className = "settings-note";
  note.textContent = "Your preferences are saved automatically.";

  container.append(audioSection, helpSection, journeySection, feedback, note);

  content.append(container);

  if (!dialog.open) {
    dialog.showModal();
  }
}

function createSection(heading) {
  const section = document.createElement("section");
  section.className = "settings-section";

  const title = document.createElement("h3");
  title.textContent = heading;

  section.append(title);

  return section;
}

function appendAudioControl(
  container,
  heading,
  enabledKey,
  volumeKey,
  defaultVolume,
  feedback,
) {
  const { settings } = getState();

  const control = document.createElement("div");
  control.className = "settings-audio-control";

  const toggleRow = document.createElement("label");
  toggleRow.className = "settings-toggle-row";

  const toggleLabel = document.createElement("span");
  toggleLabel.textContent = heading;

  const toggle = document.createElement("input");

  toggle.type = "checkbox";
  toggle.className = "settings-toggle";
  toggle.checked = settings[enabledKey] ?? true;

  const iconName = enabledKey === "musicEnabled" ? "music" : "sound";

  const icon = createIcon(iconName);

  toggleRow.append(icon, toggleLabel, toggle);

  const volumeField = document.createElement("label");
  volumeField.className = "settings-volume-field";

  const volumeHeader = document.createElement("div");
  volumeHeader.className = "settings-volume-header";

  const volumeLabel = document.createElement("span");
  volumeLabel.textContent = "Volume";

  const volumeValue = document.createElement("output");

  const slider = document.createElement("input");

  slider.type = "range";
  slider.min = "0";
  slider.max = "100";
  slider.step = "1";
  slider.id = volumeKey;
  slider.className = "settings-volume-slider";

  slider.value = Math.round((settings[volumeKey] ?? defaultVolume) * 100);

  slider.disabled = !toggle.checked;

  slider.setAttribute("aria-label", `${heading} volume`);

  volumeValue.htmlFor = slider.id;
  volumeValue.textContent = `${slider.value}%`;

  volumeHeader.append(volumeLabel, volumeValue);
  volumeField.append(volumeHeader, slider);

  toggle.addEventListener("change", () => {
    slider.disabled = !toggle.checked;

    updatePreference(enabledKey, toggle.checked, feedback);

    playSound("click");
  });

  slider.addEventListener("input", () => {
    volumeValue.textContent = `${slider.value}%`;

    updatePreference(volumeKey, Number(slider.value) / 100, feedback);
  });

  control.append(toggleRow, volumeField);

  container.append(control);
}

function updatePreference(key, value, feedback) {
  updateState((state) => {
    state.settings[key] = value;
  });

  applyAudioSettings();

  if (saveProgress()) {
    feedback.textContent = "Preferences saved.";
  } else {
    feedback.textContent =
      "Unable to save preferences. Changes apply to this session only.";
  }
}

function appendButton(container, label, action) {
  const button = document.createElement("button");

  button.type = "button";
  button.className = "settings-action-button";

  const isRestart = label === "Restart Journey";

  if (isRestart) {
    button.classList.add("button-danger");
  }

  let iconName = "back";

  if (isRestart) {
    iconName = "restart";
  } else if (label === "How to Play") {
    iconName = "journal";
  }

  setButtonIcon(button, iconName, label);

  button.addEventListener("click", () => {
    playSound("click");

    action();
  });

  container.append(button);
}
