/**
 * displays the player's discoveries, reflections, and personal growth plan.
 */

import { getState } from "../core/state.js";
import { playSound } from "../core/audio.js";
import { getGalleryExhibits } from "../data/exhibits.js";

import { isOpeningComplete, isGalleryComplete } from "../core/progress.js";
import { createIcon } from "./icons.js";

const dialog = document.getElementById("exhibit-dialog");
const title = document.getElementById("exhibit-title");
const content = document.getElementById("exhibit-content");

const pages = [
  {
    id: "opening",
    title: "My First Discoveries",
  },
  {
    id: "material",
    title: "The Things That Represent Me",
  },
  {
    id: "spiritual",
    title: "The Values That Guide Me",
  },
  {
    id: "filipino",
    title: "My Filipino Identity",
  },
  {
    id: "meaning",
    title: "My Purpose and Direction",
  },
  {
    id: "growth",
    title: "My Personal Growth Plan",
  },
  {
    id: "reflection",
    title: "Room of Becoming",
  },
];

export function openJournal() {
  title.textContent = "Self-Discovery Journal";
  content.replaceChildren();

  const book = document.createElement("div");
  book.className = "journal-book";

  const leftPage = document.createElement("section");
  leftPage.className = "journal-index";

  const leftHeading = document.createElement("h3");
  leftHeading.className = "journal-book-heading";
  leftHeading.textContent = "Chapters";

  const list = document.createElement("div");
  list.className = "journal-pages";

  const rightPage = document.createElement("section");
  rightPage.className = "journal-reader";

  const rightHeading = document.createElement("h3");
  rightHeading.className = "journal-book-heading";
  rightHeading.textContent = "My Discoveries";

  const reader = document.createElement("div");
  reader.className = "journal-page-content";
  reader.tabIndex = 0;
  reader.setAttribute("aria-label", "Journal reflections");

  const description = document.createElement("p");
  description.className = "journal-empty";
  description.textContent =
    "Select an unlocked chapter to revisit your discoveries and reflections.";

  reader.append(description);

  pages.forEach((page, index) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "journal-page-button";
    button.dataset.pageId = page.id;
    button.setAttribute("aria-pressed", "false");

    const unlocked = isPageUnlocked(page.id);

    const icon = createIcon(unlocked ? "journal" : "locked");

    const details = document.createElement("span");
    details.className = "journal-chapter-details";

    const chapter = document.createElement("span");
    chapter.className = "journal-chapter-number";
    chapter.textContent = `Chapter ${index + 1}`;

    const name = document.createElement("span");
    name.className = "journal-chapter-title";
    name.textContent = page.title;

    const status = document.createElement("span");
    status.className = "journal-chapter-status";
    status.textContent = unlocked ? "Unlocked" : "Locked";

    details.append(chapter, name);
    button.append(icon, details, status);

    if (!unlocked) {
      button.disabled = true;
      button.classList.add("locked");
    }

    button.addEventListener("click", () => {
      playSound("click");
      showPage(page, reader, list);
    });

    list.append(button);
  });

  leftPage.append(leftHeading, list);
  rightPage.append(rightHeading, reader);

  book.append(leftPage, rightPage);
  content.append(book);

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

function showPage(page, container, list) {
  if (!isPageUnlocked(page.id)) return;

  container.replaceChildren();

  list.querySelectorAll(".journal-page-button").forEach((button) => {
    const selected = button.dataset.pageId === page.id;

    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });

  const heading = document.createElement("h2");
  heading.textContent = page.title;

  container.append(heading);

  const state = getState();

  switch (page.id) {
    case "opening":
      renderOpeningPage(container, state);
      break;

    case "reflection":
      renderFinalPage(container, state);
      break;

    default:
      renderGalleryPage(container, page.id, state);
  }

  container.scrollTop = 0;
}

function renderOpeningPage(container, state) {
  appendEntry(container, "How I Describe Myself", state.player.traits);

  appendEntry(
    container,
    "The Things That Represent Me",
    state.player.possessions,
  );
}

function renderGalleryPage(container, galleryId, state) {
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

      const question =
        exhibit.reflection ??
        (exhibit.growthPlanner
          ? "What small action can you take this week to work toward a goal?"
          : "Personal Reflection");

      appendEntry(section, question, state.reflections[exhibit.id]);

      if (exhibit.optionalReflection && state.reflections[`${exhibit.id}-optional`]?.trim()) {
        appendEntry(section, exhibit.optionalReflection, state.reflections[`${exhibit.id}-optional`]);
      }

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
    capitalize(answer.value),
  );

  appendEntry(
    container,
    "Where I Can Practice It",
    capitalize(answer.location),
  );
}

function renderPathwayExplanation(container, state) {
  appendEntry(
    container,
    "Why These Choices Matter",
    state.answers["pathway-explanation"],
  );
}

function renderGrowthPlan(container, state) {
  const plan = state.growthPlan;

  const section = document.createElement("section");
  section.className = "journal-entry";

  const heading = document.createElement("h3");
  heading.textContent = "My Small Growth Plan";

  section.append(heading);

  appendEntry(section, "One Strength I Have", plan.strength);

  appendEntry(section, "One Area I Want to Improve", plan.improvement);

  appendEntry(section, "A Realistic Goal I Can Set", plan.goal);

  appendEntry(section, "One Small Action I Can Try This Week", plan.action);

  container.append(section);
}

function renderFinalPage(container, state) {
  const reflection = state.finalReflection;

  appendEntry(container, "Who I Am Beyond What I Own", reflection.material);

  appendEntry(
    container,
    "My Three Most Important Values",
    reflection.spiritual,
  );

  appendEntry(
    container,
    "Traditions I Want to Preserve",
    reflection.filipino.preserve,
  );

  appendEntry(
    container,
    "A Tradition I Want to Help Improve",
    reflection.filipino.improve,
  );

  appendEntry(
    container,
    "What Gives Me a Reason to Keep Going",
    reflection.meaning,
  );

  appendEntry(container, "My Strengths", reflection.growth.strengths);

  appendEntry(
    container,
    "An Area I Want to Improve",
    reflection.growth.improvement,
  );

  appendEntry(container, "My SMART Goal", reflection.growth.goal);

  appendEntry(container, "My Goal Deadline", reflection.growth.deadline);
}

function appendEntry(container, heading, answer) {
  const entry = document.createElement("div");
  entry.className = "journal-answer journal-entry";

  const label = document.createElement("h3");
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
