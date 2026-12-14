/**
 * collects and saves the player's personal growth plan.
 */

import { getState, updateState } from "../core/state.js";
import { saveProgress } from "../core/storage.js";

export function renderGrowthPlanner(container, onComplete) {
    container.replaceChildren();

    const savedPlan = getState().growthPlan;

    const title = document.createElement("h3");
    title.textContent = "My Personal Growth Plan";

    const instructions = document.createElement("p");
    instructions.textContent =
        "Reflect on yourself and create a realistic plan for personal improvement.";

    const form = document.createElement("form");
    form.className = "growth-plan-form";

    const fields = [
        {
            id: "strength",
            label: "What is one of your personal strengths?",
            placeholder: "Describe a strength you are proud of."
        },
        {
            id: "improvement",
            label: "What would you like to improve?",
            placeholder: "Identify an area for personal improvement."
        },
        {
            id: "goal",
            label: "What personal goal would you like to achieve?",
            placeholder: "Describe a realistic and achievable goal."
        },
        {
            id: "action",
            label: "What small action can you take this week?",
            placeholder: "Describe your first step toward your goal."
        }
    ];

    fields.forEach((field) => {
        const group = document.createElement("div");
        group.className = "growth-plan-field";

        const label = document.createElement("label");
        label.htmlFor = `growth-${field.id}`;
        label.textContent = field.label;

        const input = document.createElement("textarea");
        input.id = `growth-${field.id}`;
        input.name = field.id;
        input.placeholder = field.placeholder;
        input.value = savedPlan[field.id] ?? "";
        input.rows = 3;
        input.maxLength = 500;
        input.required = true;

        group.append(label, input);
        form.append(group);
    });

    const feedback = document.createElement("p");
    feedback.className = "activity-feedback";
    feedback.setAttribute("aria-live", "polite");

    const submitButton = document.createElement("button");
    submitButton.type = "submit";
    submitButton.className = "activity-submit";
    submitButton.textContent = "Save Growth Plan";

    form.append(feedback, submitButton);

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const formData = new FormData(form);

        const plan = {
            strength: formData.get("strength").trim(),
            improvement: formData.get("improvement").trim(),
            goal: formData.get("goal").trim(),
            action: formData.get("action").trim()
        };

        if (Object.values(plan).some((value) => !value)) {
            feedback.textContent =
                "Please complete all fields before saving.";
            return;
        }

        updateState((state) => {
            state.growthPlan = plan;
        });

        if (!saveProgress()) {
            feedback.textContent =
                "Unable to save your growth plan. Please try again.";
            return;
        }

        submitButton.disabled = true;

        onComplete(plan);
    });

    container.append(title, instructions, form);
}