/**
 * creates and manages interactive areas and exhibit indicators within museum scenes.
 */

import { isExhibitComplete } from "./progress.js";
import { getState } from "./state.js";

function createExhibitIndicator(hotspot) {
  let iconName;
  let status;

  if (hotspot.type === "opening") {
    const completed = getState().opening[hotspot.target] === true;

    iconName = completed ? "explored" : "unexplored";
    status = completed ? "Completed discovery" : "Unfinished discovery";
  } else if (hotspot.type === "artifact-review") {
    const collected = getState().artifacts.includes(hotspot.target);

    iconName = collected ? "explored" : "unexplored";
    status = collected ? "Collected artifact" : "Uncollected artifact";
  } else if (hotspot.type === "reflection" && hotspot.target === "start") {
    iconName = "unexplored";
    status = "Begin final reflection";
  } else if (hotspot.type === "exhibit" && hotspot.exhibit) {
    const exhibit = hotspot.exhibit;

    if (!exhibit.required) {
      iconName = "bonus";
      status = "Optional exhibit";
    } else if (isExhibitComplete(exhibit.gallery, exhibit.id)) {
      iconName = "explored";
      status = "Completed exhibit";
    } else {
      iconName = "unexplored";
      status = "Unfinished exhibit";
    }
  } else {
    return null;
  }

  const indicator = document.createElement("img");

  indicator.className = `hotspot-indicator ${iconName}`;
  indicator.alt = status;
  indicator.draggable = false;

  indicator.addEventListener(
    "error",
    () => {
      indicator.remove();
    },
    { once: true },
  );

  indicator.src = `./assets/icons/${iconName}.png`;

  return indicator;
}

export function renderHotspots(hotspots, onInteract) {
  const container = document.getElementById("hotspots");

  container.replaceChildren();

  for (const hotspot of hotspots) {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "hotspot";
    button.dataset.id = hotspot.id;

    button.setAttribute("aria-label", hotspot.label);
    button.title = hotspot.label;

    if (hotspot.type === "artifact-review") {
      button.classList.add("hotspot-artifact-review");
    }

    if (hotspot.id === "reflection-start") {
      button.classList.add("hotspot-reflection-start");
      button.textContent = hotspot.label;
    }
    if (
      hotspot.type === "navigation" &&
      hotspot.target === "lobby" &&
      hotspot.id !== "opening-door"
    ) {
      button.classList.add("hotspot-return");

      const icon = document.createElement("img");

      icon.src = "./assets/icons/back.png";
      icon.className = "hotspot-return-icon";
      icon.alt = "";
      icon.draggable = false;

      button.append(icon);
    }

    button.style.left = `${hotspot.x}%`;
    button.style.top = `${hotspot.y}%`;
    button.style.width = `${hotspot.width}%`;
    button.style.height = `${hotspot.height}%`;

    const spriteSource =
      hotspot.sprite === false
        ? null
        : (hotspot.sprite ?? hotspot.exhibit?.image);

    if (spriteSource) {
      const sprite = document.createElement("img");

      sprite.className = "hotspot-sprite";
      sprite.alt = "";
      sprite.draggable = false;

      sprite.addEventListener(
        "error",
        () => {
          sprite.remove();
        },
        { once: true },
      );

      sprite.src = spriteSource;

      button.append(sprite);
    }

    const indicator = createExhibitIndicator(hotspot);

    if (indicator) {
      button.append(indicator);

      button.setAttribute("aria-label", `${hotspot.label} — ${indicator.alt}`);
    }

    button.addEventListener("click", () => {
      onInteract(hotspot);
    });

    container.appendChild(button);
  }
}

export function clearHotspots() {
  document.getElementById("hotspots").replaceChildren();
}

export function setHotspotDebug(enabled) {
  document.getElementById("scene").classList.toggle("debug", enabled);
}
