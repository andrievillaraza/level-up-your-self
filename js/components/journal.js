/**
 * displays the player's discoveries, reflections, and personal growth plan.
 */

import { getState } from "../core/state.js";
import { getGalleryExhibits } from "../data/exhibits.js";

import {
    isOpeningComplete,
    isGalleryComplete
} from "../core/progress.js";

const dialog = document.getElementById("exhibit-dialog");
const title = document.getElementById("exhibit-title");
const content = document.getElementById("exhibit-content");

const pages = [
    {
        id: "opening",
        title: "My First Discoveries"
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

    const description = document.createElement("p");
    description.textContent =
        "Every discovery brings you closer to understanding yourself. Revisit your thoughts and reflections throughout your journey.";

    const list = document.createElement("div");
    list.className = "journal-pages";

    pages.forEach((page) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "journal-page-button";
        button.textContent = page.title;

        const unlocked = isPageUnlocked(page.id);

        if (!unlocked) {
            button.disabled = true;
            button.classList.add("locked");
            button.textContent += " — Locked";
        }

        button.addEventListener("click", () => {
            showPage(page);
        });

        list.append(button);
    });

    content.append(description, list);

    if (!dialog.open) {
        dialog.showModal();
    }
}

function isPageUnlocked(pageId) {
    if (pageId === "opening") {
        return isOpeningComplete();
    }

    if (pageId === "reflection") {
        return getState().journeyCompleted;
    }

    return isGalleryComplete(pageId);
}

function showPage(page) {
    if (!isPageUnlocked(page.id)) return;

    title.textContent = page.title;

    content.replaceChildren();

    const container = document.createElement("div");
    container.className = "journal-page";

    const state = getState();

    switch (page.id) {
        case "opening":
            renderOpeningPage(container, state);
            break;

        case "reflection":
            renderFinalPage(container, state);
            break;

        default:
            renderGalleryPage(
                container,
                page.id,
                state
            );
    }

    const backButton = document.createElement("button");

    backButton.type = "button";
    backButton.textContent = "Back to Journal";
    backButton.addEventListener("click", openJournal);

    content.append(container, backButton);
}

function renderOpeningPage(container, state) {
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

function renderGalleryPage(
    container,
    galleryId,
    state
) {
    const exhibits = getGalleryExhibits(galleryId);

    exhibits
        .filter((exhibit) => exhibit.required)
        .forEach((exhibit) => {
            const section = document.createElement("section");
            section.className = "journal-entry";

            const heading = document.createElement("h3");
            heading.textContent = exhibit.title;

            section.append(heading);

            if (exhibit.id === "bayanihan") {
                renderValuePractice(section, state);
            }

            if (exhibit.id === "pathway") {
                renderPathwayExplanation(section, state);
            }

            const question = exhibit.reflection ??
                (
                    exhibit.growthPlanner
                        ? "What small action can you take this week to work toward a goal?"
                        : "Personal Reflection"
                );

            appendEntry(
                section,
                question,
                state.reflections[exhibit.id]
            );

            container.append(section);
        });

    if (galleryId === "growth") {
        renderGrowthPlan(container, state);
    }
}

function renderValuePractice(container, state) {
    const answer = state.answers["bayanihan-practice"];

    if (!answer) return;

    appendEntry(
        container,
        "The Filipino Value I Want to Practice",
        capitalize(answer.value)
    );

    appendEntry(
        container,
        "Where I Can Practice It",
        capitalize(answer.location)
    );
}

function renderPathwayExplanation(container, state) {
    appendEntry(
        container,
        "Why These Choices Matter",
        state.answers["pathway-explanation"]
    );
}

function renderGrowthPlan(container, state) {
    const plan = state.growthPlan;

    const section = document.createElement("section");
    section.className = "journal-entry";

    const heading = document.createElement("h3");
    heading.textContent = "My Small Growth Plan";

    section.append(heading);

    appendEntry(
        section,
        "One Strength I Have",
        plan.strength
    );

    appendEntry(
        section,
        "One Area I Want to Improve",
        plan.improvement
    );

    appendEntry(
        section,
        "A Realistic Goal I Can Set",
        plan.goal
    );

    appendEntry(
        section,
        "One Small Action I Can Try This Week",
        plan.action
    );

    container.append(section);
}

function renderFinalPage(container, state) {
    const reflection = state.finalReflection;

    appendEntry(
        container,
        "Who I Am Beyond What I Own",
        reflection.material
    );

    appendEntry(
        container,
        "My Three Most Important Values",
        reflection.spiritual
    );

    appendEntry(
        container,
        "Traditions I Want to Preserve",
        reflection.filipino.preserve
    );

    appendEntry(
        container,
        "A Tradition I Want to Help Improve",
        reflection.filipino.improve
    );

    appendEntry(
        container,
        "What Gives Me a Reason to Keep Going",
        reflection.meaning
    );

    appendEntry(
        container,
        "My Strengths",
        reflection.growth.strengths
    );

    appendEntry(
        container,
        "An Area I Want to Improve",
        reflection.growth.improvement
    );

    appendEntry(
        container,
        "My SMART Goal",
        reflection.growth.goal
    );

    appendEntry(
        container,
        "My Goal Deadline",
        reflection.growth.deadline
    );
}

function appendEntry(container, heading, answer) {
    const entry = document.createElement("div");
    entry.className = "journal-answer";

    const label = document.createElement("h4");
    label.textContent = heading;

    entry.append(label);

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
                : "No response recorded yet.";

        entry.append(paragraph);
    }

    container.append(entry);
}

function capitalize(value) {
    if (typeof value !== "string" || !value) {
        return "";
    }

    return value.charAt(0).toUpperCase() + value.slice(1);
}