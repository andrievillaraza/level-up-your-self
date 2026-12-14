/**
 * lets players organize items into different categories.
 */

export function renderSortingActivity(activity, container, onComplete) {
    const assignments = new Map();
    let selectedItem = null;

    const instructions = document.createElement("p");
    instructions.textContent =
        "Drag an item into a category, or select an item and click a category.";

    const availableItems = document.createElement("div");
    availableItems.className = "sorting-items";

    const categories = document.createElement("div");
    categories.className = "sorting-categories";

    const counter = document.createElement("p");
    counter.className = "sorting-counter";

    const feedback = document.createElement("p");
    feedback.className = "activity-feedback";
    feedback.setAttribute("aria-live", "polite");

    const submitButton = document.createElement("button");
    submitButton.type = "button";
    submitButton.className = "activity-submit";
    submitButton.textContent = "Submit Answers";

    function assignItem(itemId, categoryId) {
        const validItem = activity.items.some(
            (item) => item.id === itemId
        );

        const validCategory = activity.categories.some(
            (category) => category.id === categoryId
        );

        if (!validItem || !validCategory) {
            return;
        }

        assignments.set(itemId, categoryId);

        selectedItem = null;
        feedback.textContent = "";

        renderItems();
    }

    function removeItem(itemId) {
        assignments.delete(itemId);

        selectedItem = null;
        feedback.textContent = "";

        renderItems();
    }

    function createItem(item, assigned = false) {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "sorting-item";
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
            if (assigned) {
                removeItem(item.id);
                return;
            }

            selectedItem =
                selectedItem === item.id ? null : item.id;

            renderItems();
        });

        if (assigned) {
            button.title = "Click to remove";
            button.setAttribute(
                "aria-label",
                `Remove ${item.text} from category`
            );
        }

        return button;
    }

    function renderItems() {
        availableItems.replaceChildren();
        categories.replaceChildren();

        activity.items.forEach((item) => {
            if (!assignments.has(item.id)) {
                availableItems.append(createItem(item));
            }
        });

        activity.categories.forEach((category) => {
            const card = document.createElement("div");
            card.className = "sorting-category";

            const title = document.createElement("h4");
            title.textContent = category.text;

            const dropZone = document.createElement("div");
            dropZone.className = "sorting-drop-zone";

            const selectButton = document.createElement("button");
            selectButton.type = "button";
            selectButton.className = "sorting-select";
            selectButton.textContent = "Place selected item here";

            selectButton.disabled = !selectedItem;

            selectButton.addEventListener("click", () => {
                if (selectedItem) {
                    assignItem(selectedItem, category.id);
                }
            });

            dropZone.addEventListener("dragover", (event) => {
                event.preventDefault();
                event.dataTransfer.dropEffect = "move";
            });

            dropZone.addEventListener("drop", (event) => {
                event.preventDefault();

                const itemId =
                    event.dataTransfer.getData("text/plain");

                assignItem(itemId, category.id);
            });

            activity.items.forEach((item) => {
                if (assignments.get(item.id) === category.id) {
                    dropZone.append(createItem(item, true));
                }
            });

            dropZone.append(selectButton);

            card.append(title, dropZone);
            categories.append(card);
        });

        counter.textContent =
            `${assignments.size}/${activity.items.length} items sorted`;
    }

    submitButton.addEventListener("click", () => {
        if (assignments.size !== activity.items.length) {
            feedback.textContent =
                "Please sort all items before submitting.";
            return;
        }

        const isCorrect = activity.items.every(
            (item) =>
                assignments.get(item.id) === item.correctCategory
        );

        if (!isCorrect) {
            feedback.textContent =
                "Some items are in the wrong category. Try again.";
            return;
        }

        submitButton.disabled = true;

        onComplete(Object.fromEntries(assignments));
    });

    container.append(
        instructions,
        availableItems,
        categories,
        counter,
        feedback,
        submitButton
    );

    renderItems();
}