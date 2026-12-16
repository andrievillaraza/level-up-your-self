/**
 * displays the ending scene and provides post-journey options.
 */

import { getState } from "../core/state.js";
import { playSound } from "../core/audio.js";
import { setButtonIcon } from "./icons.js";

const dialog = document.getElementById("exhibit-dialog");
const title = document.getElementById("exhibit-title");
const content = document.getElementById("exhibit-content");

export function openEnding({
  onReviewJournal,
  onRevisitGalleries,
  onRestartJourney,
}) {
  const state = getState();

  if (!state.journeyCompleted) return;

  title.textContent = "Your Journey Continues";

  content.replaceChildren();

  const ending = document.createElement("div");
  ending.className = "ending-content";

  const label = document.createElement("p");
  label.className = "ending-label";
  label.textContent = "Journey Completed";

  const message = document.createElement("h2");
  message.className = "ending-message";

  message.textContent =
    "You did not discover a finished version of yourself. You discovered the power to keep becoming.";

  const description = document.createElement("p");

  description.textContent =
    "Every reflection, choice, and discovery has brought you closer to understanding yourself. Carry these lessons with you as you continue to learn and grow.";

  const summary = document.createElement("div");
  summary.className = "ending-summary";

  appendSummary(summary, "Artifacts Collected", `${state.artifacts.length}/5`);

  appendSummary(
    summary,
    "Galleries Completed",
    `${
      Object.values(state.galleries).filter((gallery) => gallery.completed)
        .length
    }/5`,
  );

  appendSummary(summary, "Self Map", "Completed");

  const actions = document.createElement("div");
  actions.className = "ending-actions";

  appendButton(actions, "Review My Journal", onReviewJournal);

  appendButton(actions, "Revisit the Galleries", onRevisitGalleries);

  appendButton(actions, "Start a New Journey", () => {
    const confirmed = window.confirm(
      "Starting a new journey will erase your current discoveries, reflections, artifacts, and Self Map. Do you want to continue?",
    );

    if (confirmed) {
      onRestartJourney();
    }
  });

  ending.append(label, message, description, summary, actions);

  content.append(ending);

  if (!dialog.open) {
    dialog.showModal();
  }
}

function appendSummary(container, label, value) {
  const item = document.createElement("div");
  item.className = "ending-summary-item";

  const result = document.createElement("strong");
  result.textContent = value;

  const description = document.createElement("span");
  description.textContent = label;

  item.append(result, description);
  container.append(item);
}

function appendButton(container, label, action) {
  const button = document.createElement("button");

  button.type = "button";

  const icons = {
    "Review My Journal": "journal",
    "Revisit the Galleries": "map",
    "Start a New Journey": "restart",
  };

  if (label === "Review My Journal") {
    button.classList.add("button-primary");
  } else if (label === "Start a New Journey") {
    button.classList.add("button-danger");
  }

  setButtonIcon(button, icons[label], label);

  button.addEventListener("click", () => {
    if (typeof action === "function") {
      playSound("click");

      action();
    }
  });

  container.append(button);
}
