/**
 * handles the opening room activities and player introductions.
 */

import { getState, updateState, replaceState } from "../core/state.js";

import { completeOpeningObject, isOpeningComplete } from "../core/progress.js";

const dialog = document.getElementById("exhibit-dialog");
const title = document.getElementById("exhibit-title");
const content = document.getElementById("exhibit-content");

export function openOpeningObject(objectId) {
  content.replaceChildren();

  if (["mirror", "wardrobe", "journal"].includes(objectId)) {
    const illustration = document.createElement("div");
    illustration.className = "exhibit-illustration";
    const image = document.createElement("img");
    image.className = "exhibit-image";
    image.alt = objectId;
    image.draggable = false;
    image.addEventListener("error", () => illustration.remove(), { once: true });
    image.src = `./assets/objects/opening/${objectId}.png`;
    illustration.append(image);
    content.append(illustration);
  }

  switch (objectId) {
    case "mirror":
      renderMirror();
      break;

    case "wardrobe":
      renderWardrobe();
      break;

    case "journal":
      renderJournalIntroduction();
      break;

    default:
      return;
  }

  if (!dialog.open) {
    dialog.showModal();
  }
}

function renderMirror() {
  title.textContent = "The Mirror";

  renderPersonalInputs({
    objectId: "mirror",
    stateKey: "traits",
    question: "What three personal traits describe who you are?",
    placeholders: [
      "First personal trait",
      "Second personal trait",
      "Third personal trait",
    ],
  });
}

function renderWardrobe() {
  title.textContent = "The Wardrobe";

  renderPersonalInputs({
    objectId: "wardrobe",
    stateKey: "possessions",
    question:
      "Choose three belongings or pieces of clothing that represent who you are.",
    placeholders: ["First possession", "Second possession", "Third possession"],
  });
}

function renderPersonalInputs(config) {
  const savedAnswers = getState().player[config.stateKey] ?? [];

  const description = document.createElement("p");
  description.textContent = config.question;

  const form = document.createElement("form");
  form.className = "opening-form";

  const inputs = [];

  config.placeholders.forEach((placeholder, index) => {
    const label = document.createElement("label");
    label.htmlFor = `opening-answer-${index}`;
    label.textContent = placeholder;

    const input = document.createElement("input");
    input.type = "text";
    input.id = `opening-answer-${index}`;
    input.placeholder = placeholder;
    input.value = savedAnswers[index] ?? "";
    input.maxLength = 100;
    input.required = true;

    inputs.push(input);

    form.append(label, input);
  });

  const feedback = document.createElement("p");
  feedback.className = "activity-feedback";
  feedback.setAttribute("aria-live", "polite");

  const submitButton = document.createElement("button");
  submitButton.type = "submit";
  submitButton.textContent = "Save Answers";

  form.append(feedback, submitButton);

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const answers = inputs.map((input) => input.value.trim());

    if (answers.some((answer) => !answer)) {
      feedback.textContent = "Please complete all three answers.";
      return;
    }

    const uniqueAnswers = new Set(
      answers.map((answer) => answer.toLowerCase()),
    );

    if (uniqueAnswers.size !== answers.length) {
      feedback.textContent = "Please provide three different answers.";
      return;
    }

    const previousState = getState();

    updateState((state) => {
      state.player[config.stateKey] = answers;
    });

    if (!completeOpeningObject(config.objectId)) {
      replaceState(previousState);

      feedback.textContent = "Unable to save your answers. Please try again.";

      return;
    }

    showOpeningCompletion();
  });

  content.append(description, form);
}

function renderJournalIntroduction() {
  title.textContent = "Your Journal";

  const description = document.createElement("p");
  description.textContent =
    "Throughout your journey, this journal will record your choices, reflections, discoveries, and personal growth.";

  const instructions = document.createElement("p");
  instructions.textContent =
    "Your completed activities and reflections will be saved automatically on this device. You can revisit them as you explore the museum.";

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Begin My Journey";

  const feedback = document.createElement("p");
  feedback.className = "activity-feedback";
  feedback.setAttribute("aria-live", "polite");

  button.addEventListener("click", () => {
    if (!completeOpeningObject("journal")) {
      feedback.textContent = "Unable to save your progress. Please try again.";

      return;
    }

    showOpeningCompletion();
  });

  content.append(description, instructions, feedback, button);
}

function showOpeningCompletion() {
  title.textContent = "Discovery Recorded";

  content.replaceChildren();

  const message = document.createElement("p");

  message.textContent = isOpeningComplete()
    ? "You have completed your first discoveries. The bedroom door is now unlocked."
    : "Your progress has been recorded. Continue exploring your room.";

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Continue Exploring";

  button.addEventListener("click", () => {
    dialog.close();
  });

  content.append(message, button);
}
