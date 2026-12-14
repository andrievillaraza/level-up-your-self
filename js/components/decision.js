/**
 * collects personal decisions and the values behind them.
 */

export function renderDecisionActivity(activity, container, onComplete) {
    const form = document.createElement("form");
    form.className = "decision-form";

    const scenario = document.createElement("p");
    scenario.className = "decision-scenario";
    scenario.textContent = activity.scenario;

    const decisionTitle = document.createElement("h4");
    decisionTitle.textContent = "How would you respond?";

    const decisionOptions = document.createElement("div");
    decisionOptions.className = "activity-options";

    activity.options.forEach((option) => {
        const label = document.createElement("label");
        label.className = "activity-option";

        const input = document.createElement("input");
        input.type = "radio";
        input.name = "decision";
        input.value = option.id;

        const text = document.createElement("span");
        text.textContent = option.text;

        label.append(input, text);
        decisionOptions.append(label);
    });

    const valueTitle = document.createElement("h4");
    valueTitle.textContent = "What value guides your decision?";

    const valueOptions = document.createElement("div");
    valueOptions.className = "activity-options";

    activity.values.forEach((value) => {
        const label = document.createElement("label");
        label.className = "activity-option";

        const input = document.createElement("input");
        input.type = "radio";
        input.name = "value";
        input.value = value.id;

        const text = document.createElement("span");
        text.textContent = value.text;

        label.append(input, text);
        valueOptions.append(label);
    });

    const feedback = document.createElement("p");
    feedback.className = "activity-feedback";
    feedback.setAttribute("aria-live", "polite");

    const submitButton = document.createElement("button");
    submitButton.type = "submit";
    submitButton.className = "activity-submit";
    submitButton.textContent = "Submit Decision";

    form.append(
        scenario,
        decisionTitle,
        decisionOptions,
        valueTitle,
        valueOptions,
        feedback,
        submitButton
    );

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const formData = new FormData(form);

        const decision = formData.get("decision");
        const value = formData.get("value");

        if (!decision) {
            feedback.textContent =
                "Please select how you would respond.";
            return;
        }

        if (!value) {
            feedback.textContent =
                "Please select the value behind your decision.";
            return;
        }

        const answer = {
            decision,
            value
        };

        form.querySelectorAll("input").forEach((input) => {
            input.disabled = true;
        });

        submitButton.disabled = true;

        onComplete(answer);
    });

    container.append(form);
}