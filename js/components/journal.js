/**
 * displays journal pages and the player's saved discoveries.
 */

import { getState } from "../core/state.js";
import {
    isOpeningComplete,
    isGalleryComplete
} from "../core/progress.js";
import { getGalleryExhibits } from "../data/exhibits.js";

const dialog = document.getElementById("exhibit-dialog");
const title = document.getElementById("exhibit-title");
const content = document.getElementById("exhibit-content");

const pages = [
    {
        id: "opening",
        title: "First Room"
    },
    {
        id: "material",
        title: "The Things That Represent Me"
    },
    {
        id: "spiritual",
        title: "The Values That Guide Me"
    },
    {
        id: "filipino",
        title: "My Filipino Identity"
    },
    {
        id: "meaning",
        title: "My Purpose and Direction"
    },
    {
        id: "growth",
        title: "My Personal Growth Plan"
    },
    {
        id: "reflection",
        title: "Room of Becoming"
    }
];

export function openJournal() {
    title.textContent = "Self-Discovery Journal";

    content.replaceChildren();

    const introduction = document.createElement("p");

    introduction.textContent =
        "Every discovery is a part of your story. Revisit your answers, reflections, and personal growth throughout your journey.";

    const pageList = document.createElement("div");
    pageList.className = "journal-pages";

    pages.forEach((page, index) => {
        const unlocked = isPageUnlocked(page.id);

        const button = document.createElement("button");

        button.type = "button";
        button.className = "journal-page-button";
        button.disabled = !unlocked;

        button.textContent =
            `${index + 1}. ${page.title}${unlocked ? "" : " (Locked)"}`;

        button.addEventListener("click", () => {
            showPage(page);
        });

        pageList.append(button);
    });

    content.append(introduction, pageList);

    if (!dialog.open) {
        dialog.showModal();
    }
}

function isPageUnlocked(pageId) {
    const state = getState();

    if (pageId === "opening") {
        return isOpeningComplete();
    }

    if (pageId === "reflection") {
        return state.journeyCompleted;
    }

    return isGalleryComplete(pageId);
}

function showPage(page) {
    if (!isPageUnlocked(page.id)) return;

    title.textContent = page.title;

    content.replaceChildren();

    const pageContent = document.createElement("div");
    pageContent.className = "journal-page-content";

    if (page.id === "opening") {
        renderOpeningPage(pageContent);
    } else if (page.id === "reflection") {
        renderFinalPage(pageContent);
    } else {
        renderGalleryPage(page.id, pageContent);
    }

    const backButton = document.createElement("button");

    backButton.type = "button";
    backButton.textContent = "Back to Journal";
    backButton.addEventListener("click", openJournal);

    content.append(pageContent, backButton);
}

function appendEntry(container, heading, answer) {
    const entry = document.createElement("section");
    entry.className = "journal-entry";

    const entryTitle = document.createElement("h3");
    entryTitle.textContent = heading;

    entry.append(entryTitle);

    if (Array.isArray(answer) && answer.length > 0) {
        const list = document.createElement("ul");

        answer.forEach((value) => {
            const item = document.createElement("li");
            item.textContent = value;
            list.append(item);
        });

        entry.append(list);
    } else {
        const paragraph = document.createElement("p");

        paragraph.textContent =
            typeof answer === "string" && answer.trim()
                ? answer
                : "No response recorded.";

        entry.append(paragraph);
    }

    container.append(entry);
}

function renderOpeningPage(container) {
    const state = getState();

    appendEntry(
        container,
        "How I Describe Myself",
        state.player.traits
    );

    appendEntry(
        container,
        "The Things That Represent Me",
        state.player.possessions
    );
}

function renderGalleryPage(galleryId, container) {
    const state = getState();

    const exhibits = getGalleryExhibits(galleryId)
        .filter((exhibit) => exhibit.required);

    exhibits.forEach((exhibit) => {
        if (exhibit.growthPlanner) return;

        appendEntry(
            container,
            exhibit.reflection || exhibit.title,
            state.reflections[exhibit.id]
        );
    });

    if (galleryId === "growth") {
        renderGrowthPlan(container);
    }
}

function renderGrowthPlan(container) {
    const { growthPlan } = getState();

    const heading = document.createElement("h2");
    heading.textContent = "My Small Growth Plan";

    container.append(heading);

    appendEntry(
        container,
        "One Strength I Have",
        growthPlan.strength
    );

    appendEntry(
        container,
        "One Area I Want to Improve",
        growthPlan.improvement
    );

    appendEntry(
        container,
        "A Realistic Goal I Can Set",
        growthPlan.goal
    );

    appendEntry(
        container,
        "One Small Action I Can Try This Week",
        growthPlan.action
    );
}

function renderFinalPage(container) {
    const { finalReflection } = getState();

    appendEntry(
        container,
        "Who I Am Beyond My Possessions",
        finalReflection.material
    );

    appendEntry(
        container,
        "My Core Values",
        finalReflection.spiritual
    );

    appendEntry(
        container,
        "Traditions I Want to Preserve",
        finalReflection.filipino.preserve
    );

    appendEntry(
        container,
        "What I Want to Improve",
        finalReflection.filipino.improve
    );

    appendEntry(
        container,
        "My Reason to Keep Going",
        finalReflection.meaning
    );

    appendEntry(
        container,
        "My Strengths",
        finalReflection.growth.strengths
    );

    appendEntry(
        container,
        "My Area for Improvement",
        finalReflection.growth.improvement
    );

    appendEntry(
        container,
        "My SMART Goal",
        finalReflection.growth.goal
    );

    appendEntry(
        container,
        "My Deadline",
        finalReflection.growth.deadline
    );
}