/** handles saving, loading, and clearing game progress using local storage. */

import { getState, replaceState } from "./state.js";

const storageKey = "level-up-your-self-save";

function isValidState(saved, expected) {
  if (Array.isArray(expected)) {
    return (
      Array.isArray(saved) && saved.every((item) => typeof item === "string")
    );
  }

  if (expected !== null && typeof expected === "object") {
    if (saved === null || typeof saved !== "object" || Array.isArray(saved)) {
      return false;
    }

    return Object.keys(expected).every(
      (key) =>
        Object.hasOwn(saved, key) && isValidState(saved[key], expected[key]),
    );
  }

  return typeof saved === typeof expected;
}

export function saveProgress() {
  try {
    const state = getState();

    localStorage.setItem(storageKey, JSON.stringify(state));

    return true;
  } catch (error) {
    console.error("Failed to save progress:", error);

    return false;
  }
}

export function loadProgress() {
  try {
    const savedData = localStorage.getItem(storageKey);

    if (!savedData) {
      return false;
    }

    const savedState = JSON.parse(savedData);
    const expectedState = getState();

    if (
      !isValidState(savedState, expectedState) ||
      savedState.version !== expectedState.version
    ) {
      console.warn("Invalid or incompatible saved progress.");

      return false;
    }

    replaceState(savedState);

    return true;
  } catch (error) {
    console.error("Failed to load progress:", error);

    return false;
  }
}

export function hasSavedProgress() {
  try {
    return localStorage.getItem(storageKey) !== null;
  } catch (error) {
    console.error("Failed to check saved progress:", error);

    return false;
  }
}

export function clearSavedProgress() {
  try {
    localStorage.removeItem(storageKey);

    return true;
  } catch (error) {
    console.error("Failed to clear saved progress:", error);

    return false;
  }
}
