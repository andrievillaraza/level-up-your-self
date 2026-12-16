/**
 * lets players drag, select, and organize objects with illustrated item cards.
 */

import { playSound } from "../core/audio.js";

export function renderDragDropActivity(activity, container, onComplete) {
  const selected = new Map();

  const availableItems = document.createElement("div");
  availableItems.className = "drag-items";

  const dropZone = document.createElement("div");
  dropZone.className = "drop-zone";

  const selectedItems = document.createElement("div");
  selectedItems.className = "selected-items";

  const counter = document.createElement("p");
  counter.className = "selection-counter";

  const feedback = document.createElement("p");
  feedback.className = "activity-feedback";
  feedback.setAttribute("aria-live", "polite");

  const submitButton = document.createElement("button");
  submitButton.type = "button";
  submitButton.className = "activity-submit";
  submitButton.textContent = "Submit Answer";

  function createItemImage(item) {
    if (!item.image) {
      return null;
    }

    const image = document.createElement("img");
    image.className = "drag-item-image";
    image.alt = "";
    image.draggable = false;

    image.addEventListener(
      "error",
      () => {
        image.remove();
      },
      { once: true },
    );

    image.src = item.image;

    return image;
  }

  function updateCounter() {
    counter.textContent = `${selected.size}/${activity.requiredCount} objects selected`;
  }

  function addItem(itemId) {
    const item = activity.items.find((item) => item.id === itemId);

    if (!item || selected.has(itemId)) {
      return;
    }

    if (selected.size >= activity.requiredCount) {
      feedback.textContent = `You can only choose ${activity.requiredCount} objects.`;
      return;
    }

    selected.set(itemId, {
      itemId,
      category: "",
      note: "",
    });

    playSound("click");

    feedback.textContent = "";

    renderItems();
  }

  function removeItem(itemId) {
    selected.delete(itemId);

    playSound("click");

    feedback.textContent = "";

    renderItems();
  }

  function renderItems() {
    availableItems.replaceChildren();
    selectedItems.replaceChildren();

    activity.items.forEach((item) => {
      if (selected.has(item.id)) {
        return;
      }

      const button = document.createElement("button");
      button.type = "button";
      button.className = "drag-item";
      button.draggable = true;

      const image = createItemImage(item);

      if (image) {
        button.append(image);
      }

      const name = document.createElement("span");
      name.className = "drag-item-name";
      name.textContent = item.text;

      button.append(name);

      button.addEventListener("dragstart", (event) => {
        event.dataTransfer.setData("text/plain", item.id);
        event.dataTransfer.effectAllowed = "move";
      });

      button.addEventListener("click", () => {
        addItem(item.id);
      });

      availableItems.append(button);
    });

    selected.forEach((answer, itemId) => {
      const item = activity.items.find((item) => item.id === itemId);

      const card = document.createElement("div");
      card.className = "selected-item";

      const header = document.createElement("div");
      header.className = "selected-item-header";

      const image = createItemImage(item);

      if (image) {
        header.append(image);
      }

      const name = document.createElement("h4");
      name.textContent = item.text;

      header.append(name);

      const label = document.createElement("label");
      label.htmlFor = `category-${itemId}`;
      label.textContent = "What does this represent?";

      const category = document.createElement("select");
      category.id = `category-${itemId}`;

      const placeholder = document.createElement("option");
      placeholder.value = "";
      placeholder.textContent = "Select a meaning";

      category.append(placeholder);

      activity.categories.forEach((option) => {
        const element = document.createElement("option");
        element.value = option.id;
        element.textContent = option.text;

        category.append(element);
      });

      category.value = answer.category;

      category.addEventListener("change", () => {
        playSound("click");

        answer.category = category.value;
      });

      card.append(header, label, category);

      if (activity.allowNote) {
        const note = document.createElement("textarea");
        note.placeholder = "Add a short note (optional)";
        note.setAttribute("aria-label", `Note for ${item.text}`);
        note.rows = 2;
        note.maxLength = 200;
        note.value = answer.note;

        note.addEventListener("input", () => {
          answer.note = note.value;
        });

        card.append(note);
      }

      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.textContent = "Remove";

      removeButton.addEventListener("click", () => {
        removeItem(itemId);
      });

      card.append(removeButton);
      selectedItems.append(card);
    });

    updateCounter();
  }

  const dropLabel = document.createElement("p");
  dropLabel.textContent = "Drag objects here or click an object to add it.";

  dropZone.append(dropLabel, counter, selectedItems);

  dropZone.addEventListener("dragover", (event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  });

  dropZone.addEventListener("drop", (event) => {
    event.preventDefault();

    const itemId = event.dataTransfer.getData("text/plain");

    addItem(itemId);
  });

  submitButton.addEventListener("click", () => {
    playSound("click");

    if (selected.size !== activity.requiredCount) {
      feedback.textContent = `Please select ${activity.requiredCount} objects.`;
      return;
    }

    const answers = Array.from(selected.values());

    if (answers.some((answer) => !answer.category)) {
      feedback.textContent = "Please choose a meaning for every object.";
      return;
    }

    submitButton.disabled = true;

    onComplete(answers);
  });

  container.append(availableItems, dropZone, feedback, submitButton);

  renderItems();
}
