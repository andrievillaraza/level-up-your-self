/**
 * generates the player's personalized and printable self map.
 */

import { getState } from "../core/state.js";
import { getActivity } from "../data/activities.js";
import { setButtonIcon } from "./icons.js";

const dialog = document.getElementById("exhibit-dialog");
const title = document.getElementById("exhibit-title");
const content = document.getElementById("exhibit-content");

export function openSelfMap(onContinue) {
    const state = getState();

    if (!state.journeyCompleted) return;

    title.textContent = "My Self Map";
    content.replaceChildren();

    const selfMap = document.createElement("article");
    selfMap.className = "self-map";
    selfMap.id = "self-map";

    const header = document.createElement("header");
    header.className = "self-map-header";

    const heading = document.createElement("h2");
    heading.textContent = "My Self Map";

    const subtitle = document.createElement("p");
    subtitle.textContent = "A Journey of Self-Discovery";

    header.append(heading, subtitle);
    selfMap.append(header);

    renderMaterialSection(selfMap, state);
    renderSpiritualSection(selfMap, state);
    renderFilipinoSection(selfMap, state);
    renderMeaningSection(selfMap, state);
    renderGrowthSection(selfMap, state);

    const footer = document.createElement("footer");
    footer.className = "self-map-footer";

    footer.textContent =
        "Level Up Your Self — GE 1: Understanding the Self";

    selfMap.append(footer);

    const actions = document.createElement("div");
    actions.className = "self-map-actions";

    const printButton = document.createElement("button");
    printButton.type = "button";
    setButtonIcon(printButton, "print", "Print My Self Map");

    printButton.addEventListener("click", () => {
        window.print();
    });

    const continueButton = document.createElement("button");
    continueButton.type = "button";
    continueButton.textContent = "Continue";

    continueButton.addEventListener("click", () => {
        if (typeof onContinue === "function") {
            onContinue();
        } else {
            dialog.close();
        }
    });

    actions.append(printButton, continueButton);

    content.append(selfMap, actions);

    if (!dialog.open) {
        dialog.showModal();
    }
}

function createSection(container, heading, topic) {
    const section = document.createElement("section");
    section.className = "self-map-section";

    const title = document.createElement("h3");
    title.textContent = heading;

    const subtitle = document.createElement("p");
    subtitle.className = "self-map-topic";
    subtitle.textContent = topic;

    section.append(title, subtitle);
    container.append(section);

    return section;
}

function appendAnswer(container, label, answer) {
    const entry = document.createElement("div");
    entry.className = "self-map-entry";

    const heading = document.createElement("h4");
    heading.textContent = label;

    const paragraph = document.createElement("p");

    if (Array.isArray(answer)) {
        paragraph.textContent =
            answer.length > 0
                ? answer.join(", ")
                : "No response recorded.";
    } else {
        paragraph.textContent =
            answer || "No response recorded.";
    }

    entry.append(heading, paragraph);
    container.append(entry);
}

function getOptionLabels(activityId, answers) {
    const activity = getActivity(activityId);

    if (!Array.isArray(answers)) return [];

    return answers.map((answer) => {
        const option = activity?.options?.find(
            (option) => option.id === answer
        );

        return option?.text || answer;
    });
}

function getBackpackObjects(state) {
    const answers = state.answers["backpack-activity"];
    const activity = getActivity("backpack-activity");

    if (!Array.isArray(answers)) return [];

    return answers.map((answer) => {
        const item = activity?.items?.find(
            (item) => item.id === answer.itemId
        );

        return item?.text || item?.label ||
            answer.itemId || "Object";
    });
}

function renderMaterialSection(container, state) {
    const section = createSection(
        container,
        "Who I Am Now",
        "Material Self"
    );

    appendAnswer(
        section,
        "My personal traits",
        state.player.traits
    );

    appendAnswer(
        section,
        "My meaningful possessions",
        state.player.possessions
    );

    appendAnswer(
        section,
        "My Backpack discoveries",
        getBackpackObjects(state)
    );

    appendAnswer(
        section,
        "Who I am beyond what I own",
        state.finalReflection.material
    );
}

function renderSpiritualSection(container, state) {
    const section = createSection(
        container,
        "What I Value",
        "Spiritual Self"
    );

    appendAnswer(
        section,
        "My three core values",
        state.finalReflection.spiritual
    );
}

function renderFilipinoSection(container, state) {
    const section = createSection(
        container,
        "Where I Come From",
        "Filipino Identity"
    );

    appendAnswer(
        section,
        "Traditions I want to preserve",
        state.finalReflection.filipino.preserve
    );

    appendAnswer(
        section,
        "A practice I want to improve",
        state.finalReflection.filipino.improve
    );
}

function renderMeaningSection(container, state) {
    const section = createSection(
        container,
        "What Gives My Life Meaning",
        "Meaning of Life"
    );

    appendAnswer(
        section,
        "My sources of meaning",
        getOptionLabels(
            "pathway-activity",
            state.answers["pathway-activity"]
        )
    );

    appendAnswer(
        section,
        "My reason to keep going",
        state.finalReflection.meaning
    );
}

function renderGrowthSection(container, state) {
    const section = createSection(
        container,
        "Who I Want to Become",
        "Personal Development"
    );

    const growth = state.finalReflection.growth;

    appendAnswer(
        section,
        "My strengths",
        growth.strengths
    );

    appendAnswer(
        section,
        "My area for improvement",
        growth.improvement
    );

    appendAnswer(
        section,
        "My SMART goal",
        growth.goal
    );

    appendAnswer(
        section,
        "My deadline",
        growth.deadline
    );
}