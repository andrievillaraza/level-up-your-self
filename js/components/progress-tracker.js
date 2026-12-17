/**
 * displays collected gallery artifacts using individual progress slots.
 */

import { getOverallProgress } from "../core/progress.js";
import { getState } from "../core/state.js";
import { artifacts } from "../data/artifacts.js";

export function renderProgressTracker(container) {
    const progress = getOverallProgress();
    const state = getState();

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

    Object.values(artifacts).forEach((artifact) => {
        const collected = state.artifacts.includes(artifact.id);

        const slot = document.createElement("span");
        slot.className = "artifact-slot";
        slot.dataset.artifactId = artifact.id;
        slot.title = `${artifact.name} — ${collected ? "Collected" : "Not collected"}`;

        slot.setAttribute("aria-hidden", "true");

        if (collected) {
            slot.classList.add("collected");
        }

        const gem = document.createElement("span");
        gem.className = "artifact-gem";

        slot.append(gem);

        if (collected && artifact.image) {
            const image = document.createElement("img");
            image.className = "artifact-slot-image";
            image.alt = artifact.name;
            image.draggable = false;
            image.hidden = true;

            image.addEventListener("load", () => {
                gem.hidden = true;
                image.hidden = false;
            }, { once: true });

            image.addEventListener("error", () => {
                image.remove();
                gem.hidden = false;
            }, { once: true });

            image.src = artifact.image;

            slot.append(image);
        }

        slots.append(slot);
    });

    container.append(label, slots);
}