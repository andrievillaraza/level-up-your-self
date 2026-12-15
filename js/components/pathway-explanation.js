/**
 * collects the player's explanation of their meaningful life choices.
 */

import { getState } from "../core/state.js";

export function renderPathwayExplanation(container, onComplete) {
    container.replaceChildren();

    const saved = getState().answers["pathway-explanation"];

    const heading = document.createElement("h3");
    heading.textContent = "Why These Choices Matter";

    const description = document.createElement("p");
    description.textContent =
        "In one or two sentences, explain why the areas you selected give your life meaning.";

    const form = document.createElement("form");
    form.className = "reflection-form";

    const label = document.createElement("label");
    label.htmlFor = "pathway-explanation";
    label.textContent = "Your explanation";

    const textarea = document.createElement("textarea");

    textarea.id = "pathway-explanation";
    textarea.name = "explanation";
    textarea.rows = 4;
    textarea.maxLength = 500;
    textarea.required = true;
    textarea.value = saved ?? "";

    const feedback = document.createElement("p");
    feedback.setAttribute("aria-live", "polite");

    const submit = document.createElement("button");

    submit.type = "submit";
    submit.textContent = "Continue to Reflection";

    form.append(label, textarea, feedback, submit);

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const explanation = textarea.value.trim();

        if (!explanation) {
            feedback.textContent =
                "Please explain why your choices are meaningful to you.";

            return;
        }

        onComplete(explanation);
    });

    container.append(heading, description, form);
}