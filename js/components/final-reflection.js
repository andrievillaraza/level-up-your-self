/**
 * manages the five final reflection screens and saves final discoveries.
 */

import { getState, updateState, replaceState } from "../core/state.js";
import { saveProgress } from "../core/storage.js";
import { areAllGalleriesComplete } from "../core/progress.js";
import { getActivity } from "../data/activities.js";
import { setButtonIcon } from "./icons.js";

const dialog = document.getElementById("exhibit-dialog");
const title = document.getElementById("exhibit-title");
const content = document.getElementById("exhibit-content");

const values = [
  "Courage",
  "Wisdom",
  "Family",
  "Freedom",
  "Kindness",
  "Faith",
  "Honesty",
  "Compassion",
  "Respect",
  "Responsibility",
  "Hope",
  "Justice",
];

const traditions = [
  "Bayanihan or helping in the community",
  "Speaking our local language",
  "Cooking and sharing local food",
  "Weaving and other local crafts",
  "Community festivals and celebrations",
  "Songs, dances, and stories",
  "Showing respect to elders",
  "Making parol",
];

let currentStep = 0;
let completionHandler = null;

export function openFinalReflection(onComplete) {
  if (!areAllGalleriesComplete()) return;

  currentStep = 0;
  completionHandler = onComplete;

  renderStep();

  if (!dialog.open) {
    dialog.showModal();
  }
}

function renderStep() {
  title.textContent = "The Room of Becoming";

  content.replaceChildren();

  const progress = document.createElement("p");
  progress.className = "final-reflection-progress";
  progress.textContent = `Reflection ${currentStep + 1} of 5`;

  const progressBar = document.createElement("progress");
  progressBar.max = 5;
  progressBar.value = currentStep + 1;
  progressBar.setAttribute("aria-label", "Final reflection progress");

  const form = document.createElement("form");
  form.className = "final-reflection-form";

  if (currentStep === 0) {
    const introduction = document.createElement("p");
    introduction.textContent = "You have explored five parts of yourself. Before you leave, look at your answers again. Keep what is still true, and change what is not.";
    content.append(introduction);
  }

  content.append(progress, progressBar, form);

  let collectAnswer;

  switch (currentStep) {
    case 0:
      collectAnswer = renderMaterialReflection(form);
      break;

    case 1:
      collectAnswer = renderSpiritualReflection(form);
      break;

    case 2:
      collectAnswer = renderFilipinoReflection(form);
      break;

    case 3:
      collectAnswer = renderMeaningReflection(form);
      break;

    case 4:
      collectAnswer = renderGrowthReflection(form);
      break;
  }

  const feedback = document.createElement("p");
  feedback.className = "reflection-feedback";
  feedback.setAttribute("aria-live", "polite");

  const actions = document.createElement("div");
  actions.className = "final-reflection-actions";

  if (currentStep > 0) {
    const backButton = document.createElement("button");

    backButton.type = "button";
    setButtonIcon(backButton, "back", "Previous");

    backButton.addEventListener("click", () => {
      currentStep--;
      renderStep();
    });

    actions.append(backButton);
  }

  const nextButton = document.createElement("button");

  nextButton.type = "submit";

  nextButton.textContent =
    currentStep === 4 ? "Complete Reflection" : "Save and Continue";

  actions.append(nextButton);

  form.append(feedback, actions);

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const answer = collectAnswer();

    if (!answer.valid) {
      feedback.textContent = answer.message;
      return;
    }

    const previousState = getState();

    updateState((state) => {
      state.finalReflection[answer.key] = answer.value;
      if (answer.discoveries) {
        state.player.traits = answer.discoveries.traits;
        state.player.possessions = answer.discoveries.possessions;
        state.answers["backpack-activity"] = answer.discoveries.backpack;
      }
    });

    if (!saveProgress()) {
      replaceState(previousState);
      feedback.textContent = "Unable to save your progress. Please try again.";
      return;
    }

    if (currentStep < 4) {
      currentStep++;
      renderStep();
    } else {
      finishReflection();
    }
  });
}

function appendHeading(container, heading, description) {
  const headingElement = document.createElement("h3");
  headingElement.textContent = heading;

  const paragraph = document.createElement("p");
  paragraph.textContent = description;

  container.append(headingElement, paragraph);
}

function appendEarlierAnswer(container, heading, answer) {
  const section = document.createElement("section");
  section.className = "earlier-discoveries";

  const label = document.createElement("h4");
  label.textContent = heading;

  const paragraph = document.createElement("p");

  paragraph.textContent = Array.isArray(answer)
    ? answer.join(", ") || "No response recorded."
    : answer || "No response recorded.";

  section.append(label, paragraph);
  container.append(section);
}

function createTextField(container, label, value = "") {
  const field = document.createElement("label");
  field.className = "final-reflection-field";

  const labelText = document.createElement("span");
  labelText.textContent = label;

  const input = document.createElement("textarea");

  input.rows = 3;
  input.maxLength = 500;
  input.required = true;
  input.value = value;

  field.append(labelText, input);
  container.append(field);

  return input;
}

function createSelection(container, options, saved, limit) {
  const group = document.createElement("div");
  group.className = "final-reflection-options";

  const inputs = [];

  options.forEach((option) => {
    const label = document.createElement("label");

    const input = document.createElement("input");

    input.type = "checkbox";
    input.value = option;
    input.checked = saved.includes(option);

    const text = document.createElement("span");
    text.textContent = option;

    label.append(input, text);
    group.append(label);

    inputs.push(input);
  });

  function getSelected() {
    return inputs.filter((input) => input.checked).map((input) => input.value);
  }

  function updateOptions() {
    const reachedLimit = getSelected().length >= limit;

    inputs.forEach((input) => {
      input.disabled = reachedLimit && !input.checked;
    });
  }

  inputs.forEach((input) => {
    input.addEventListener("change", updateOptions);
  });

  container.append(group);

  updateOptions();

  return getSelected;
}

function renderMaterialReflection(form) {
  const state = getState();

  appendHeading(
    form,
    "Who I Am",
    "Who are you beyond what you own and how others see you?",
  );

  const traits = state.player.traits.map((value, index) =>
    createTextField(form, `Personal trait ${index + 1} (keep or revise)`, value));
  const possessions = state.player.possessions.map((value, index) =>
    createTextField(form, `Possession ${index + 1} (keep or revise)`, value));

  const activity = getActivity("backpack-activity");
  const backpack = state.answers["backpack-activity"] ?? [];
  const objectFields = Array.from({ length: 3 }, (_, index) => {
    const saved = backpack[index] ?? {};
    const label = document.createElement("label");
    label.className = "final-reflection-field";
    label.textContent = `Backpack object ${index + 1} (keep or revise)`;
    const select = document.createElement("select");
    select.required = true;
    for (const item of activity.items) {
      const option = document.createElement("option");
      option.value = item.id;
      option.textContent = item.text;
      select.append(option);
    }
    select.value = saved.itemId ?? "";
    label.append(select);
    const meaningLabel = document.createElement("label");
    meaningLabel.className = "final-reflection-field";
    meaningLabel.textContent = "What does this object represent?";
    const category = document.createElement("select");
    category.required = true;
    for (const item of activity.categories) {
      const option = document.createElement("option");
      option.value = item.id;
      option.textContent = item.text;
      category.append(option);
    }
    category.value = saved.category ?? "";
    meaningLabel.append(category);
    const note = createTextField(form, "Object note (optional)", saved.note ?? "");
    note.required = false;
    note.maxLength = 200;
    select.addEventListener("change", () => {
      category.value = "";
      note.value = "";
    });
    note.closest("label").before(label, meaningLabel);
    return { select, category, note };
  });

  appendEarlierAnswer(
    form,
    "Your Keepsake Box reflection",
    state.reflections["keepsake-box"],
  );

  const input = createTextField(
    form,
    "Beyond what I own and how others see me, I am someone who...",
    state.finalReflection.material,
  );

  return () => {
    const value = input.value.trim();

    return {
      key: "material",
      value,
      discoveries: {
        traits: traits.map((input) => input.value.trim()),
        possessions: possessions.map((input) => input.value.trim()),
        backpack: objectFields.map(({ select, category, note }) => ({
          itemId: select.value, category: category.value, note: note.value.trim(),
        })),
      },
      valid: Boolean(value) && [traits, possessions].every((fields) =>
        fields.length === 3 && fields.every((field) => field.value.trim()) &&
        new Set(fields.map((field) => field.value.trim().toLowerCase())).size === 3
      ) && new Set(objectFields.map(({ select }) => select.value)).size === 3 &&
        objectFields.every(({ select, category }) => select.value && category.value),
      message: "Write your reflection and provide three distinct traits, possessions, and backpack objects with meanings.",
    };
  };
}

function renderSpiritualReflection(form) {
  const state = getState();

  appendHeading(
    form,
    "What I Value",
    "Which three values do you want to guide you as you keep growing?",
  );

  appendEarlierAnswer(
    form,
    "Your earlier reflection on values",
    state.reflections["lantern"],
  );

  appendEarlierAnswer(form, "How my beliefs influence my decisions", state.reflections.compass);
  appendEarlierAnswer(form, "How I respect different beliefs", state.reflections.heart);

  const decision = state.answers["lantern-activity"];

  if (decision?.value) {
    appendEarlierAnswer(
      form,
      "The value that guided your decision",
      getActivity("lantern-activity")?.values?.find((item) => item.id === decision.value)?.text ?? decision.value,
    );
  }

  const getSelected = createSelection(
    form,
    values,
    state.finalReflection.spiritual,
    3,
  );

  return () => {
    const value = getSelected();

    return {
      key: "spiritual",
      value,
      valid: value.length === 3,
      message: "Please select exactly three values.",
    };
  };
}

function renderFilipinoReflection(form) {
  const state = getState();

  appendHeading(
    form,
    "Where I Come From",
    "Which Filipino traditions would you preserve, and which one would you help improve?",
  );

  appendEarlierAnswer(
    form,
    "A tradition that matters to you",
    state.reflections["parol"],
  );

  appendEarlierAnswer(
    form,
    "What you learned from your community",
    state.reflections["bayanihan"],
  );

  appendEarlierAnswer(form, "Respecting different Filipino cultures", state.reflections["regional-textile"]);

  const practice = state.answers["bayanihan-practice"];

  if (practice) {
    appendEarlierAnswer(
      form,
      "The Filipino value you want to practice",
      practice.value,
    );

    appendEarlierAnswer(
      form,
      "Where you want to practice it",
      practice.location,
    );
  }

  const selectionHeading = document.createElement("h4");
  selectionHeading.textContent = "Traditions I want to preserve";

  form.append(selectionHeading);

  const savedTraditions = state.finalReflection.filipino.preserve;
  const getSelected = createSelection(form, traditions, savedTraditions, traditions.length);
  const custom = createTextField(form, "My own tradition to preserve (optional)",
    savedTraditions.filter((item) => !traditions.includes(item)).join(", "));
  custom.required = false;

  const improvement = createTextField(
    form,
    "One tradition or practice I would help improve",
    state.finalReflection.filipino.improve,
  );

  return () => {
    const preserve = getSelected();
    if (custom.value.trim()) preserve.push(custom.value.trim());
    const improve = improvement.value.trim();

    return {
      key: "filipino",
      value: { preserve, improve },
      valid: preserve.length > 0 && Boolean(improve),
      message:
        "Choose at least one tradition and describe one practice you would improve.",
    };
  };
}

function renderMeaningReflection(form) {
  const state = getState();

  appendHeading(
    form,
    "What Gives My Life Meaning",
    "What gives you a reason to keep going when life gets hard?",
  );

  const activity = getActivity("pathway-activity");
  const selected = state.answers["pathway-activity"];

  const selectedLabels = Array.isArray(selected)
    ? activity.options
        .filter((option) => selected.includes(option.id))
        .map((option) => option.text)
    : [];

  appendEarlierAnswer(form, "Your chosen sources of meaning", selectedLabels);

  appendEarlierAnswer(
    form,
    "Your earlier sources of meaning",
    state.reflections["pathway"],
  );

  const explanation = state.answers["pathway-explanation"];

  if (explanation) {
    appendEarlierAnswer(form, "Why your choices matter", explanation);
  }

  appendEarlierAnswer(
    form,
    "A goal that matters to you",
    state.reflections["star"],
  );

  const support = document.createElement("p");
  support.textContent = "You do not have to face hard times alone. You can talk to someone you trust, such as a family member, a friend, a teacher, or a guidance counselor.";
  form.append(support);

  const input = createTextField(
    form,
    "When life gets hard, I keep going because...",
    state.finalReflection.meaning,
  );

  return () => {
    const value = input.value.trim();

    return {
      key: "meaning",
      value,
      valid: Boolean(value),
      message: "Please write your personal reflection.",
    };
  };
}

function renderGrowthReflection(form) {
  const state = getState();

  const plan = state.growthPlan;
  const previous = state.finalReflection.growth;

  appendHeading(
    form,
    "Who I Want to Become",
    "Who do you want to become, and what is your next step?",
  );

  appendEarlierAnswer(form, "Your earlier strength", plan.strength);
  appendEarlierAnswer(form, "Your earlier area for improvement", plan.improvement);
  appendEarlierAnswer(form, "Your earlier goal", plan.goal);

  appendEarlierAnswer(form, "Your planned small action", plan.action);

  const goalReflection = state.reflections["goal-board"];

  if (goalReflection) {
    appendEarlierAnswer(
      form,
      "Your earlier reflection on growth",
      goalReflection,
    );
  }

  const firstStrength = createTextField(
    form,
    "My first strength",
    previous.strengths[0] || plan.strength,
  );

  const secondStrength = createTextField(
    form,
    "My second strength",
    previous.strengths[1] || "",
  );

  const improvement = createTextField(
    form,
    "One area I want to improve",
    previous.improvement || plan.improvement,
  );

  const goal = createTextField(
    form,
    "By my deadline, I will (specific action) so that I can (reason)...",
    previous.goal || plan.goal,
  );

  const guide = document.createElement("p");

  guide.textContent =
    "Specific: What exactly will I do? Measurable: How will I know that I did it? Achievable: Can I do it with the time and help I have? Relevant: Why does it matter to me? Time-bound: When will I finish? Example: By the last day of this month, I will review my notes for 20 minutes three times a week so that I can feel more prepared for quizzes.";

  form.append(guide);

  const deadlineField = document.createElement("label");
  deadlineField.className = "final-reflection-field";

  const deadlineLabel = document.createElement("span");
  deadlineLabel.textContent = "My deadline";

  const deadline = document.createElement("input");

  const today = new Date();

  const minimumDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  deadline.type = "date";
  deadline.required = true;
  deadline.min = minimumDate;
  deadline.value = previous.deadline;

  deadlineField.append(deadlineLabel, deadline);
  form.append(deadlineField);

  return () => {
    const strengths = [firstStrength.value.trim(), secondStrength.value.trim()];

    const improvementValue = improvement.value.trim();
    const goalValue = goal.value.trim();
    const deadlineValue = deadline.value;

    const allFilled =
      strengths.every(Boolean) &&
      improvementValue &&
      goalValue &&
      deadlineValue;

    const distinctStrengths =
      strengths[0].toLowerCase() !== strengths[1].toLowerCase();

    return {
      key: "growth",
      value: {
        strengths,
        improvement: improvementValue,
        goal: goalValue,
        deadline: deadlineValue,
      },
      valid: Boolean(
        allFilled && distinctStrengths && deadlineValue >= minimumDate,
      ),
      message: !allFilled
        ? "Please complete every field."
        : !distinctStrengths
          ? "Please provide two different strengths."
          : "Please choose today or a future date for your deadline.",
    };
  };
}

function finishReflection() {
  const previousState = getState();

  updateState((state) => {
    state.journeyCompleted = true;
  });

  if (!saveProgress()) {
    replaceState(previousState);

    const feedback = content.querySelector(".reflection-feedback");

    feedback.textContent =
      "Unable to save your completed journey. Please try again.";

    return;
  }

  title.textContent = "Reflection Completed";

  content.replaceChildren();

  const message = document.createElement("p");

  message.textContent =
    "You have brought together your discoveries, values, identity, purpose, and goals. Your personalized Self Map is ready.";

  const button = document.createElement("button");

  button.type = "button";
  button.textContent = "View My Self Map";

  button.addEventListener("click", () => {
    if (typeof completionHandler === "function") {
      completionHandler();
    } else {
      dialog.close();
    }
  });

  content.append(message, button);
}
