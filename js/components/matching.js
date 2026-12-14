/**
 * lets players match items to their corresponding descriptions.
 */

export function renderMatchingActivity(activity, container, onComplete) {
    const matches = new Map();
    let selectedItem = null;

    const instructions = document.createElement("p");
    instructions.textContent =
        "Drag an item to its matching description, or select an item and click a description.";

    const availableItems = document.createElement("div");
    availableItems.className = "matching-items";

    const targets = document.createElement("div");
    targets.className = "matching-targets";

    const counter = document.createElement("p");
    counter.className = "matching-counter";

    const feedback = document.createElement("p");
    feedback.className = "activity-feedback";
    feedback.setAttribute("aria-live", "polite");

    const submitButton = document.createElement("button");
    submitButton.type = "button";
    submitButton.className = "activity-submit";
    submitButton.textContent = "Submit Matches";

    function assignMatch(itemId, targetId) {
        const validItem = activity.items.some(
            (item) => item.id === itemId
        );

        const validTarget = activity.targets.some(
            (target) => target.id === targetId
        );

        if (!validItem || !validTarget) {
            return;
        }

        matches.forEach((value, key) => {
            if (value === itemId) {
                matches.delete(key);
            }
        });

        matches.set(targetId, itemId);

        selectedItem = null;
        feedback.textContent = "";

        renderMatches();
    }

    function removeMatch(targetId) {
        matches.delete(targetId);

        selectedItem = null;
        feedback.textContent = "";

        renderMatches();
    }

    function renderMatches() {
        availableItems.replaceChildren();
        targets.replaceChildren();

        activity.items.forEach((item) => {
            if (Array.from(matches.values()).includes(item.id)) {
                return;
            }

            const button = document.createElement("button");
            button.type = "button";
            button.className = "matching-item";
            button.textContent = item.text;
            button.draggable = true;

            button.setAttribute(
                "aria-pressed",
                String(selectedItem === item.id)
            );

            if (selectedItem === item.id) {
                button.classList.add("selected");
            }

            button.addEventListener("dragstart", (event) => {
                event.dataTransfer.setData("text/plain", item.id);
                event.dataTransfer.effectAllowed = "move";
            });

            button.addEventListener("click", () => {
                selectedItem =
                    selectedItem === item.id ? null : item.id;

                renderMatches();
            });

            availableItems.append(button);
        });

        activity.targets.forEach((target) => {
            const card = document.createElement("div");
            card.className = "matching-target";

            const description = document.createElement("p");
            description.textContent = target.text;

            const dropZone = document.createElement("button");
            dropZone.type = "button";
            dropZone.className = "matching-drop-zone";

            const matchedId = matches.get(target.id);

            const matchedItem = activity.items.find(
                (item) => item.id === matchedId
            );

            dropZone.textContent = matchedItem
                ? matchedItem.text
                : "Drop or select an item";

            dropZone.setAttribute(
                "aria-label",
                `${target.text}: ${dropZone.textContent}`
            );

            if (matchedItem) {
                dropZone.classList.add("matched");
            }

            dropZone.addEventListener("dragover", (event) => {
                event.preventDefault();
                event.dataTransfer.dropEffect = "move";
            });

            dropZone.addEventListener("drop", (event) => {
                event.preventDefault();

                const itemId =
                    event.dataTransfer.getData("text/plain");

                assignMatch(itemId, target.id);
            });

            dropZone.addEventListener("click", () => {
                if (selectedItem) {
                    assignMatch(selectedItem, target.id);
                } else if (matchedId) {
                    removeMatch(target.id);
                }
            });

            card.append(description, dropZone);

            if (matchedItem) {
                const removeButton = document.createElement("button");
                removeButton.type = "button";
                removeButton.className = "matching-remove";
                removeButton.textContent = "Remove";

                removeButton.addEventListener("click", () => {
                    removeMatch(target.id);
                });

                card.append(removeButton);
            }

            targets.append(card);
        });

        counter.textContent =
            `${matches.size}/${activity.targets.length} items matched`;
    }

    submitButton.addEventListener("click", () => {
        if (matches.size !== activity.targets.length) {
            feedback.textContent =
                "Please complete all matches before submitting.";
            return;
        }

        const isCorrect = activity.targets.every(
            (target) =>
                matches.get(target.id) === target.correctItem
        );

        if (!isCorrect) {
            feedback.textContent =
                "Some matches are incorrect. Please try again.";
            return;
        }

        const answers = Object.fromEntries(matches);

        submitButton.disabled = true;

        onComplete(answers);
    });

    container.append(
        instructions,
        availableItems,
        targets,
        counter,
        feedback,
        submitButton
    );

    renderMatches();
}