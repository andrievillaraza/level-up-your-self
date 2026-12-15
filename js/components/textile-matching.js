/**
 * handles regional textile matching through drag-and-drop
 * and click-based interactions.
 */

export function renderTextileMatching(
    activity,
    container,
    onComplete
) {
    container.replaceChildren();

    const matches = new Map();

    let selectedItem = null;

    const heading = document.createElement("h3");
    heading.textContent = activity.title;

    const instructions = document.createElement("p");
    instructions.textContent =
        "Match each textile to its corresponding community. You can drag a textile or select it and click its destination.";

    const layout = document.createElement("div");
    layout.className = "textile-matching";

    const textileList = document.createElement("div");
    textileList.className = "textile-list";

    const map = document.createElement("div");
    map.className = "textile-map";

    const feedback = document.createElement("p");
    feedback.className = "activity-feedback";
    feedback.setAttribute("aria-live", "polite");

    const submit = document.createElement("button");
    submit.type = "button";
    submit.textContent = "Submit Answers";

    function createTextile(item) {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "textile-item";
        button.draggable = true;
        button.dataset.itemId = item.id;

        if (item.image) {
            const image = document.createElement("img");

            image.src = item.image;
            image.alt = item.text ?? item.label ?? item.id;
            image.draggable = false;

            image.addEventListener("error", () => {
                image.remove();
            });

            button.append(image);
        }

        const label = document.createElement("span");
        label.textContent =
            item.text ?? item.label ?? item.id;

        button.append(label);

        if (selectedItem === item.id) {
            button.classList.add("selected");
        }

        button.addEventListener("click", () => {
            selectedItem = item.id;

            feedback.textContent =
                "Select the corresponding community.";

            renderItems();
        });

        button.addEventListener("dragstart", (event) => {
            selectedItem = item.id;

            event.dataTransfer.setData(
                "text/plain",
                item.id
            );

            event.dataTransfer.effectAllowed = "move";
        });

        return button;
    }

    function assignTextile(targetId, itemId) {
        const validItem = activity.items.some(
            (item) => item.id === itemId
        );

        const validTarget = activity.targets.some(
            (target) => target.id === targetId
        );

        if (!validItem || !validTarget) return;

        for (const [key, value] of matches) {
            if (value === itemId) {
                matches.delete(key);
            }
        }

        matches.set(targetId, itemId);

        selectedItem = null;

        feedback.textContent = "";

        renderItems();
    }

    function createTarget(target) {
        const zone = document.createElement("div");
        zone.className = "textile-target";

        const button = document.createElement("button");

        button.type = "button";
        button.className = "textile-drop-zone";

        const label = document.createElement("strong");

        label.textContent =
            target.text ?? target.label ?? target.id;

        const assignedItem = activity.items.find(
            (item) => item.id === matches.get(target.id)
        );

        const answer = document.createElement("span");

        answer.textContent = assignedItem
            ? assignedItem.text ??
                assignedItem.label ??
                assignedItem.id
            : "Place textile here";

        button.append(label, answer);

        if (assignedItem) {
            button.classList.add("filled");
        }

        button.addEventListener("click", () => {
            if (!selectedItem) {
                feedback.textContent =
                    "Select a textile first.";

                return;
            }

            assignTextile(target.id, selectedItem);
        });

        button.addEventListener("dragover", (event) => {
            event.preventDefault();

            event.dataTransfer.dropEffect = "move";

            button.classList.add("drag-over");
        });

        button.addEventListener("dragleave", () => {
            button.classList.remove("drag-over");
        });

        button.addEventListener("drop", (event) => {
            event.preventDefault();

            button.classList.remove("drag-over");

            const itemId =
                event.dataTransfer.getData("text/plain");

            assignTextile(target.id, itemId);
        });

        zone.append(button);

        if (assignedItem) {
            const remove = document.createElement("button");

            remove.type = "button";
            remove.className = "textile-remove";
            remove.textContent = "Remove";

            remove.setAttribute(
                "aria-label",
                `Remove textile from ${label.textContent}`
            );

            remove.addEventListener("click", () => {
                matches.delete(target.id);

                feedback.textContent = "";

                renderItems();
            });

            zone.append(remove);
        }

        return zone;
    }

    function renderItems() {
        textileList.replaceChildren();
        map.replaceChildren();

        const assigned = new Set(matches.values());

        activity.items.forEach((item) => {
            if (!assigned.has(item.id)) {
                textileList.append(createTextile(item));
            }
        });

        if (activity.mapImage) {
            const image = document.createElement("img");

            image.className = "textile-map-image";
            image.src = activity.mapImage;
            image.alt = "Map of the Philippines";

            image.addEventListener("error", () => {
                image.remove();
            });

            map.append(image);
        }

        activity.targets.forEach((target) => {
            map.append(createTarget(target));
        });
    }

    submit.addEventListener("click", () => {
        if (matches.size !== activity.targets.length) {
            feedback.textContent =
                "Match all textiles before submitting.";

            return;
        }

        const correct = activity.targets.every(
            (target) =>
                matches.get(target.id) === target.correctItem
        );

        if (!correct) {
            feedback.textContent =
                "Some matches are incorrect. Review your answers and try again.";

            return;
        }

        onComplete(Object.fromEntries(matches));
    });

    layout.append(textileList, map);

    container.append(
        heading,
        instructions,
        layout,
        feedback,
        submit
    );

    renderItems();
}