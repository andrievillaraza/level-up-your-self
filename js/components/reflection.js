/**
 * displays reflection questions and saves player responses.
 */

import { getState, updateState } from "../core/state.js";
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

    form.append(label, textarea, feedback, submitButton);
    container.append(title, form);

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const answer = textarea.value.trim();

        if (!answer) {
            feedback.textContent = "Please write your reflection.";
            return;
        }

        updateState((state) => {
            state.reflections[exhibit.id] = answer;
        });

        const saved = saveProgress();

        if (!saved) {
            feedback.textContent = "Unable to save. Please try again.";
            return;
        }

        feedback.textContent = "Reflection saved.";

        textarea.disabled = true;
        submitButton.disabled = true;

        onComplete(answer);
    });
}