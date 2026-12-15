/**
 * displays the player's collected artifacts using individual progress slots.
 */

import { getOverallProgress } from "../core/progress.js";

export function renderProgressTracker(container) {
    const progress = getOverallProgress();

    container.replaceChildren();

    const label = document.createElement("p");
    label.className = "progress-label";

    const title = document.createElement("span");
    title.textContent = "Artifacts";

    const count = document.createElement("span");
    count.className = "progress-count";
    count.textContent = `${progress.completed}/${progress.total}`;

    label.append(title, count);

    const slots = document.createElement("div");
    slots.className = "artifact-slots";

    slots.setAttribute("role", "progressbar");
    slots.setAttribute("aria-label", "Collected artifacts");
    slots.setAttribute("aria-valuemin", "0");
    slots.setAttribute("aria-valuemax", String(progress.total));
    slots.setAttribute("aria-valuenow", String(progress.completed));

    for (let i = 0; i < progress.total; i++) {
        const slot = document.createElement("span");
        slot.className = "artifact-slot";

        if (i < progress.completed) {
            slot.classList.add("collected");
        }

        slot.setAttribute("aria-hidden", "true");

        const gem = document.createElement("span");
        gem.className = "artifact-gem";

        slot.append(gem);
        slots.append(slot);
    }

    container.append(label, slots);
}