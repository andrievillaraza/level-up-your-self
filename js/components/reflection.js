/**
 * displays reflection questions and saves player responses.
 */

import { getState, updateState, replaceState } from "../core/state.js";
import { saveProgress } from "../core/storage.js";

export function renderReflection(exhibit, container, onComplete) {
  container.replaceChildren();

  const title = document.createElement("h3");
  title.textContent = "Personal Reflection";

  const form = document.createElement("form");
  form.className = "reflection-form";

  const label = document.createElement("label");
  label.htmlFor = "reflection-answer";
  label.textContent = exhibit.reflection;

  const textarea = document.createElement("textarea");
  textarea.id = "reflection-answer";
  textarea.className = "reflection-input";
  textarea.placeholder = "Write your thoughts here...";
  textarea.rows = 4;
  textarea.maxLength = 500;
  textarea.required = true;

  const state = getState();

  textarea.value = state.reflections[exhibit.id] ?? "";

  const feedback = document.createElement("p");
  feedback.className = "reflection-feedback";
  feedback.setAttribute("aria-live", "polite");

  const submitButton = document.createElement("button");
  submitButton.type = "submit";
  submitButton.className = "reflection-submit";
  submitButton.textContent = "Save Reflection";

  form.append(label, textarea);

  const optionalKey = `${exhibit.id}-optional`;
  let optionalInput = null;

  if (exhibit.optionalReflection) {
    const optionalLabel = document.createElement("label");
    optionalLabel.htmlFor = "reflection-optional-answer";
    optionalLabel.textContent = `${exhibit.optionalReflection} (Optional)`;

    optionalInput = document.createElement("textarea");
    optionalInput.id = "reflection-optional-answer";
    optionalInput.className = "reflection-input";
    optionalInput.placeholder = "Write your thoughts here, or leave blank.";
    optionalInput.rows = 3;
    optionalInput.maxLength = 500;
    optionalInput.value = state.reflections[optionalKey] ?? "";

    form.append(optionalLabel, optionalInput);
  }

  form.append(feedback, submitButton);
  container.append(title, form);

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const answer = textarea.value.trim();

    if (!answer) {
      feedback.textContent = "Please write your reflection.";
      return;
    }

    const previousState = getState();

    updateState((state) => {
      state.reflections[exhibit.id] = answer;

      if (optionalInput) {
        state.reflections[optionalKey] = optionalInput.value.trim();
      }
    });

    const saved = saveProgress();

    if (!saved) {
      replaceState(previousState);

      feedback.textContent = "Unable to save. Please try again.";
      return;
    }

    feedback.textContent = "Reflection saved.";

    textarea.disabled = true;
    if (optionalInput) optionalInput.disabled = true;
    submitButton.disabled = true;

    onComplete(answer);
  });
}
