/**
 * displays activities and checks player answers.
 */

import { getActivity } from "../data/activities.js";
import { renderDragDropActivity } from "./drag-drop.js";
import { renderMatchingActivity } from "./matching.js";
import { renderSortingActivity } from "./sorting.js";
import { renderDecisionActivity } from "./decision.js";

export function renderActivity(activityId, container, onComplete) {
    const activity = getActivity(activityId);

    if (!activity) {
        return false;
    }

    container.replaceChildren();

    const title = document.createElement("h3");
    title.textContent = activity.title;

    const question = document.createElement("p");
    question.textContent = activity.question;

    container.append(title, question);

    switch (activity.type) {
        case "single-choice":
        case "multiple-choice":
            renderChoiceActivity(activity, container, onComplete);
            break;

        case "drag-and-drop":
            renderDragDropActivity(activity, container, onComplete);
            break;

        case "matching":
            renderMatchingActivity(activity, container, onComplete);
            break;

        case "sorting":
            renderSortingActivity(activity, container, onComplete);
            break;

        case "decision":
            renderDecisionActivity(activity, container, onComplete);
            break;

        default:
            const message = document.createElement("p");
            message.textContent = "This activity is not available yet.";

            container.append(message);

            return false;
    }

    return true;
}

function renderChoiceActivity(activity, container, onComplete) {
    const form = document.createElement("form");
    form.className = "activity-form";

    const options = document.createElement("div");
    options.className = "activity-options";

    const feedback = document.createElement("p");
    feedback.className = "activity-feedback";
    feedback.setAttribute("aria-live", "polite");

    const isMultiple = activity.type === "multiple-choice";

    const maxSelections = isMultiple
        ? activity.maxSelections ?? activity.options.length
        : 1;

    const counter = document.createElement("p");
    counter.className = "selection-counter";
    counter.setAttribute("aria-live", "polite");

    function getSelectedAnswers() {
        return Array.from(
            form.querySelectorAll("input:checked")
        ).map((input) => input.value);
    }

    function updateSelections() {
        if (!isMultiple) {
            return;
        }

        const selected = getSelectedAnswers();

        counter.textContent =
            `${selected.length}/${maxSelections} selected`;

        form.querySelectorAll("input").forEach((input) => {
            input.disabled =
                !input.checked &&
                selected.length >= maxSelections;
        });
    }

    activity.options.forEach((option) => {
        const label = document.createElement("label");
        label.className = "activity-option";

        const input = document.createElement("input");
        input.type = isMultiple ? "checkbox" : "radio";
        input.name = "activity-answer";
        input.value = option.id;

        const text = document.createElement("span");
        text.textContent = option.text;

        input.addEventListener("change", () => {
            feedback.textContent = "";
            updateSelections();
        });

        label.append(input, text);
        options.append(label);
    });

    const submitButton = document.createElement("button");
    submitButton.type = "submit";
    submitButton.className = "activity-submit";
    submitButton.textContent = "Submit Answer";

    if (isMultiple && activity.maxSelections) {
        const instructions = document.createElement("p");

        instructions.textContent =
            `Select up to ${maxSelections} options.`;

        form.append(instructions);
    }

    form.append(options);

    if (isMultiple) {
        form.append(counter);
    }

    form.append(feedback, submitButton);
    container.append(form);

    updateSelections();

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const selected = getSelectedAnswers();

        if (selected.length === 0) {
            feedback.textContent = "Please select an answer.";
            return;
        }

        if (selected.length > maxSelections) {
            feedback.textContent =
                `Please select no more than ${maxSelections} options.`;
            return;
        }

        const answer = isMultiple ? selected : selected[0];

        if (!isCorrectAnswer(activity, answer)) {
            feedback.textContent = "Not quite. Try again.";
            return;
        }

        feedback.textContent = "Answer submitted.";

        form.querySelectorAll("input").forEach((input) => {
            input.disabled = true;
        });

        submitButton.disabled = true;

        onComplete(answer);
    });
}

function isCorrectAnswer(activity, answer) {
    if (activity.type === "multiple-choice") {
        if (!activity.correctAnswers) {
            return true;
        }

        return (
            answer.length === activity.correctAnswers.length &&
            activity.correctAnswers.every((id) => answer.includes(id))
        );
    }

    if (activity.correctAnswer === undefined) {
        return true;
    }

    return answer === activity.correctAnswer;
}