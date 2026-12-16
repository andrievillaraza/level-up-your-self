/**
 * collects and saves the player's personal growth plan.
 */

import { getState, updateState, replaceState } from "../core/state.js";
import { saveProgress } from "../core/storage.js";

export function renderGrowthPlanner(container, onComplete) {
  container.replaceChildren();

  const savedPlan = getState().growthPlan;

  const title = document.createElement("h3");
  title.textContent = "My Personal Growth Plan";

  const instructions = document.createElement("p");
  instructions.textContent =
    "Complete your plan. Choose a chip or type your own answer.";

  const form = document.createElement("form");
  form.className = "growth-plan-form";

  const fields = [
    {
      id: "strength",
      label: "One strength I have is...",
      suggestions: ["Patient", "Creative", "Hardworking", "Curious", "Good listener", "Organized"],
      placeholder: "Describe a strength you are proud of.",
    },
    {
      id: "improvement",
      label: "One area I want to improve is...",
      suggestions: ["Managing my time", "Staying focused", "Asking for help", "Speaking in class", "Being more patient"],
      placeholder: "Identify an area for personal improvement.",
    },
    {
      id: "goal",
      label: "A realistic goal I can set is...",
      suggestions: ["Review my notes three times this week", "Ask one question in class this week", "Finish one task before using my phone each day"],
      placeholder: "Describe a realistic and achievable goal.",
    },
    {
      id: "action",
      label: "One small action I can try this week is...",
      suggestions: ["Write a to-do list tonight", "Set a 20-minute study timer", "Ask a teacher or classmate about one difficult topic"],
      placeholder: "Describe your first step toward your goal.",
    },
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

    const suggestions = document.createElement("div");
    suggestions.className = "growth-suggestions";
    suggestions.style.display = "flex";
    suggestions.style.flexWrap = "wrap";
    suggestions.style.gap = "8px";

    for (const suggestion of field.suggestions) {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.textContent = suggestion;
      chip.addEventListener("click", () => {
        input.value = suggestion;
        input.focus();
      });
      suggestions.append(chip);
    }

    group.append(label, suggestions, input);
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
      action: formData.get("action").trim(),
    };

    if (Object.values(plan).some((value) => !value)) {
      feedback.textContent = "Please complete all fields before saving.";
      return;
    }

    const previousState = getState();

    updateState((state) => {
      state.growthPlan = plan;
    });

    if (!saveProgress()) {
      replaceState(previousState);

      feedback.textContent =
        "Unable to save your growth plan. Please try again.";
      return;
    }

    submitButton.disabled = true;

    onComplete(plan);
  });

  container.append(title, instructions, form);
}
