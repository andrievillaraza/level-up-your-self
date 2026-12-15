/**
 * lets players choose a Filipino value and where to practice it.
 */

import { getState } from "../core/state.js";

const values = [
    { id: "bayanihan", label: "Bayanihan" },
    { id: "paggalang", label: "Paggalang" },
    { id: "malasakit", label: "Malasakit" },
    { id: "katapatan", label: "Katapatan" }
];

const locations = [
    { id: "home", label: "Home" },
    { id: "school", label: "School" },
    { id: "community", label: "Community" }
];

export function renderValuePractice(container, onComplete) {
    container.replaceChildren();

    const saved = getState().answers["bayanihan-practice"];

    const heading = document.createElement("h3");
    heading.textContent = "Putting Values into Practice";

    const description = document.createElement("p");
    description.textContent =
        "Choose one Filipino value and identify where you can practice it in your everyday life.";

    const form = document.createElement("form");
    form.className = "value-practice-form";

    const valueGroup = createOptionGroup(
        "Which value would you like to practice?",
        "practice-value",
        values,
        saved?.value
    );

    const locationGroup = createOptionGroup(
        "Where can you practice this value?",
        "practice-location",
        locations,
        saved?.location
    );

    const feedback = document.createElement("p");
    feedback.setAttribute("aria-live", "polite");

    const submit = document.createElement("button");
    submit.type = "submit";
    submit.textContent = "Continue to Reflection";

    form.append(
        valueGroup,
        locationGroup,
        feedback,
        submit
    );

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const data = new FormData(form);

        const value = data.get("practice-value");
        const location = data.get("practice-location");

        const validValue = values.some(
            (option) => option.id === value
        );

        const validLocation = locations.some(
            (option) => option.id === location
        );

        if (!validValue || !validLocation) {
            feedback.textContent =
                "Please choose one value and one location.";

            return;
        }

        onComplete({
            value,
            location
        });
    });

    container.append(heading, description, form);
}

function createOptionGroup(
    question,
    name,
    options,
    savedValue
) {
    const fieldset = document.createElement("fieldset");

    const legend = document.createElement("legend");
    legend.textContent = question;

    fieldset.append(legend);

    options.forEach((option) => {
        const label = document.createElement("label");
        label.className = "choice-option";

        const input = document.createElement("input");

        input.type = "radio";
        input.name = name;
        input.value = option.id;
        input.required = true;
        input.checked = savedValue === option.id;

        const text = document.createElement("span");
        text.textContent = option.label;

        label.append(input, text);

        fieldset.append(label);
    });

    return fieldset;
}