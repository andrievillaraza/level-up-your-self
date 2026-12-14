/**
 * displays how many artifacts the player has collected.
 */

import { getOverallProgress } from "../core/progress.js";

export function renderProgressTracker(container) {
    const progress = getOverallProgress();

    container.replaceChildren();

    const label = document.createElement("p");
    label.className = "progress-label";
    label.textContent =
        `Artifacts: ${progress.completed}/${progress.total}`;

    const progressBar = document.createElement("progress");
    progressBar.className = "progress-bar";
    progressBar.max = progress.total;
    progressBar.value = progress.completed;
    progressBar.setAttribute("aria-label", "Collected artifacts");

    container.append(label, progressBar);
}