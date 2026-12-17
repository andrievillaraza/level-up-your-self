/**
 * displays exhibits, manages activities, and handles gallery completion.
 */

import { getActivity } from "../data/activities.js";
import { renderActivity } from "./activity.js";
import { renderReflection } from "./reflection.js";
import { renderGrowthPlanner } from "./growth-planner.js";
import { renderValuePractice } from "./value-practice.js";
import { renderPathwayExplanation } from "./pathway-explanation.js";
import { getState, updateState, replaceState } from "../core/state.js";
import { saveProgress } from "../core/storage.js";
import { playSound } from "../core/audio.js";
import { returnToLobby } from "../core/navigation.js";
import { getGalleryArtifact } from "../data/artifacts.js";

import {
  completeExhibit,
  isExhibitComplete,
  isGalleryComplete,
  getOverallProgress,
} from "../core/progress.js";

const dialog = document.getElementById("exhibit-dialog");
const title = document.getElementById("exhibit-title");
const content = document.getElementById("exhibit-content");
const closeButton = document.getElementById("close-dialog");

export function initializeExhibit() {
  closeButton.addEventListener("click", closeExhibit);

  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
  });
}

export function openExhibit(exhibit) {
  if (!exhibit) return;

  title.textContent = exhibit.title;
  content.replaceChildren();

  if (exhibit.image) {
    const illustration = document.createElement("div");
    illustration.className = "exhibit-illustration";

    const image = document.createElement("img");
    image.className = "exhibit-image";
    image.alt = exhibit.title;
    image.draggable = false;

    image.addEventListener(
      "error",
      () => {
        illustration.remove();
      },
      { once: true },
    );

    image.src = exhibit.image;

    illustration.append(image);
    content.append(illustration);
  }

  const description = document.createElement("p");
  description.textContent = exhibit.description;

  content.append(description);

  if (exhibit.community) {
    const community = document.createElement("p");
    community.className = "exhibit-concept";
    community.textContent = exhibit.community;
    content.append(community);
  }

  if (exhibit.concept) {
    const concept = document.createElement("p");

    concept.className = "exhibit-concept";
    concept.textContent = exhibit.concept;

    content.append(concept);
  }

  if (exhibit.gallery === "material") {
    showEarlierDiscoveries(exhibit);
  }

  if (exhibit.required && exhibit.activityId) {
    showActivityButton(exhibit);
  }

  if (!dialog.open) {
    dialog.showModal();
  }
}

function showEarlierDiscoveries(exhibit) {
  const state = getState();

  let heading;
  let answers;

  switch (exhibit.id) {
    case "mirror":
      heading = "How You Describe Yourself";
      answers = state.player.traits;
      break;

    case "wardrobe":
      heading = "The Things That Represent You";
      answers = state.player.possessions;
      break;

    default:
      return;
  }

  const section = document.createElement("section");
  section.className = "earlier-discoveries";

  const sectionTitle = document.createElement("h3");
  sectionTitle.textContent = heading;

  const introduction = document.createElement("p");
  introduction.textContent =
    "These are the answers you shared at the beginning of your journey.";

  section.append(sectionTitle, introduction);

  if (answers.length > 0) {
    const list = document.createElement("ul");

    answers.forEach((answer) => {
      const item = document.createElement("li");

      item.textContent = answer;

      list.append(item);
    });

    section.append(list);
  } else {
    const message = document.createElement("p");

    message.textContent = "No earlier answers have been recorded.";

    section.append(message);
  }

  content.append(section);
}

function saveActivityAnswer(answerKey, answer, onSuccess) {
  const previousState = getState();

  updateState((state) => {
    state.answers[answerKey] = answer;
  });

  if (saveProgress()) {
    onSuccess();
    return;
  }

  replaceState(previousState);

  title.textContent = "Unable to Save";
  content.replaceChildren();

  const message = document.createElement("p");

  message.textContent = "Your answer could not be saved. Please try again.";

  const retryButton = document.createElement("button");

  retryButton.type = "button";
  retryButton.textContent = "Retry Saving";

  retryButton.addEventListener("click", () => {
    saveActivityAnswer(answerKey, answer, onSuccess);
  });

  content.append(message, retryButton);
}

function showActivityButton(exhibit) {
  const completed = isExhibitComplete(exhibit.gallery, exhibit.id);

  const button = document.createElement("button");
  button.type = "button";

  button.textContent = completed ? "Revisit Activity" : "Start Activity";

  if (completed) {
    const status = document.createElement("p");

    status.textContent = "You have already completed this exhibit.";

    content.append(status);
  }

  button.addEventListener("click", () => {
    playSound("click");

    renderActivity(exhibit.activityId, content, (answer) => {
      saveActivityAnswer(exhibit.activityId, answer, () => {
        title.textContent = exhibit.title;

        showResearchFeedback(exhibit, () => {
          if (exhibit.gallery === "filipino" && exhibit.id === "bayanihan") {
            showValuePractice(exhibit);
          } else if (
            exhibit.gallery === "meaning" &&
            exhibit.id === "pathway"
          ) {
            showPathwayExplanation(exhibit);
          } else if (exhibit.growthPlanner) {
            showGrowthPlanner(exhibit);
          } else {
            showReflection(exhibit);
          }
        });
      });
    });
  });

  content.append(button);
}

function showResearchFeedback(exhibit, onContinue) {
  const activity = getActivity(exhibit.activityId);
  if (!activity?.feedback && !activity?.details?.length) {
    onContinue();
    return;
  }

  content.replaceChildren();
  const heading = document.createElement("h3");
  heading.textContent = "What You Discovered";
  content.append(heading);

  if (activity.feedback) {
    const message = document.createElement("p");
    message.textContent = activity.feedback;
    content.append(message);
  }

  if (activity.details?.length) {
    const list = document.createElement("ul");
    for (const detail of activity.details) {
      const item = document.createElement("li");
      item.textContent = detail;
      list.append(item);
    }
    content.append(list);
  }

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Continue";
  button.addEventListener("click", () => {
    playSound("click");
    onContinue();
  });
  content.append(button);
}

function showValuePractice(exhibit) {
  renderValuePractice(content, (answer) => {
    saveActivityAnswer("bayanihan-practice", answer, () => {
      title.textContent = exhibit.title;
      showReflection(exhibit);
    });
  });
}

function showPathwayExplanation(exhibit) {
  renderPathwayExplanation(content, (answer) => {
    saveActivityAnswer("pathway-explanation", answer, () => {
      title.textContent = exhibit.title;
      showReflection(exhibit);
    });
  });
}

function showReflection(exhibit) {
  renderReflection(exhibit, content, () => {
    finishExhibit(exhibit);
  });
}

function showGrowthPlanner(exhibit) {
  renderGrowthPlanner(content, () => {
    showReflection({
      ...exhibit,
      reflection:
        exhibit.reflection ??
        "What small action can you take this week to work toward a goal?",
    });
  });
}

function finishExhibit(exhibit) {
  const wasGalleryComplete = isGalleryComplete(exhibit.gallery);

  if (!completeExhibit(exhibit.gallery, exhibit.id)) {
    title.textContent = "Unable to Save";
    content.replaceChildren();

    const message = document.createElement("p");

    message.textContent =
      "Your exhibit completion could not be saved. Please try again.";

    const retryButton = document.createElement("button");

    retryButton.type = "button";
    retryButton.textContent = "Retry Saving";

    retryButton.addEventListener("click", () => {
      finishExhibit(exhibit);
    });

    content.append(message, retryButton);

    return;
  }

  const galleryCompleted =
    !wasGalleryComplete && isGalleryComplete(exhibit.gallery);

  if (galleryCompleted) {
    showGalleryCompletion(exhibit.gallery);
  } else {
    playSound("journal");

    showExhibitCompletion(exhibit);
  }
}

function showExhibitCompletion(exhibit) {
  title.textContent = "Exhibit Completed";
  content.replaceChildren();

  const message = document.createElement("p");

  message.textContent = exhibit.growthPlanner
    ? "Your answer, personal growth plan, and reflection have been saved."
    : "Your answer and reflection have been saved.";

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Continue Exploring";

  button.addEventListener("click", closeExhibit);

  content.append(message, button);
}

function showGalleryCompletion(galleryId) {
  const artifact = getGalleryArtifact(galleryId);
  const progress = getOverallProgress();

  if (artifact) {
    playSound("artifact");

    document.dispatchEvent(
      new CustomEvent("artifact-earned", {
        detail: {
          artifact,
          final: progress.completed === progress.total,
        },
      }),
    );
  }

  title.textContent = "Gallery Completed!";
  content.replaceChildren();

  const reward = document.createElement("div");
  reward.className = "artifact-reward";

  const label = document.createElement("p");
  label.textContent = artifact
    ? "You have earned a new artifact."
    : "You have completed this gallery.";

  reward.append(label);

  if (artifact) {
    if (artifact.image) {
      const display = document.createElement("div");
      display.className = "artifact-display";

      const image = document.createElement("img");
      image.className = "artifact-image";
      image.alt = artifact.name;
      image.draggable = false;

      image.addEventListener(
        "error",
        () => {
          display.remove();
        },
        { once: true },
      );

      image.src = artifact.image;

      const sparkle = document.createElement("div");
      sparkle.className = "artifact-sparkle";
      sparkle.setAttribute("aria-hidden", "true");

      display.append(image, sparkle);
      reward.append(display);
    }

    const name = document.createElement("h3");
    name.className = "artifact-name";
    name.textContent = artifact.name;

    const description = document.createElement("p");
    description.textContent = artifact.description;

    reward.append(name, description);
  }

  const counter = document.createElement("p");
  counter.textContent = `Artifacts collected: ${progress.completed}/${progress.total}`;

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Return to Central Hall";
  button.classList.add("button-primary");

  button.addEventListener("click", () => {
    returnToLobby();
    closeExhibit();
  });

  reward.append(counter);

  if (progress.completed === progress.total) {
    const celebration = document.createElement("div");
    celebration.className = "room-unlock-celebration";

    const key = document.createElement("img");
    key.className = "museum-key";
    key.alt = "";
    key.draggable = false;

    key.addEventListener("error", () => key.remove(), { once: true });

    key.src = "./assets/objects/museum-key.png";

    const heading = document.createElement("h3");
    heading.textContent = "Room of Becoming Unlocked!";

    const message = document.createElement("p");
    message.textContent =
      "You have collected all five artifacts. The final room awaits you. Your journey of self-discovery is ready for its next chapter.";

    celebration.append(key, heading, message);

    reward.append(celebration);
  }

  reward.append(button);

  content.append(reward);
}

export function closeExhibit() {
  if (!dialog.open) return;

  playSound("click");

  dialog.close();
}
