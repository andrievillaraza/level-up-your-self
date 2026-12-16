/**
 * verifies progress saving, loading, clearing,
 * saved-state validation, and storage failure handling.
 */

import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";

import {
  getState,
  updateState,
  resetState,
} from "../js/core/state.js";

import {
  saveProgress,
  loadProgress,
  hasSavedProgress,
  clearSavedProgress,
} from "../js/core/storage.js";

const storageKey = "level-up-your-self-save";
const storage = new Map();

let simulateReadFailure = false;
let simulateWriteFailure = false;
let simulateRemoveFailure = false;

Object.defineProperty(globalThis, "localStorage", {
  configurable: true,

  value: {
    getItem(key) {
      if (simulateReadFailure) {
        throw new Error("Simulated read failure");
      }

      return storage.get(key) ?? null;
    },

    setItem(key, value) {
      if (simulateWriteFailure) {
        throw new Error("Simulated write failure");
      }

      storage.set(key, String(value));
    },

    removeItem(key) {
      if (simulateRemoveFailure) {
        throw new Error("Simulated remove failure");
      }

      storage.delete(key);
    },

    clear() {
      storage.clear();
    },
  },
});

beforeEach(() => {
  resetState();
  storage.clear();

  simulateReadFailure = false;
  simulateWriteFailure = false;
  simulateRemoveFailure = false;
});

function storeState(state) {
  storage.set(storageKey, JSON.stringify(state));
}

function assertInvalidSave(savedState) {
  const previousState = getState();

  storeState(savedState);

  assert.equal(loadProgress(), false);
  assert.deepEqual(getState(), previousState);
}

test("no saved progress exists initially", () => {
  assert.equal(hasSavedProgress(), false);
});

test("loading without saved progress returns false", () => {
  const previousState = getState();

  assert.equal(loadProgress(), false);
  assert.deepEqual(getState(), previousState);
});

test("saveProgress stores the complete game state", () => {
  assert.equal(saveProgress(), true);

  const savedState = JSON.parse(storage.get(storageKey));

  assert.deepEqual(savedState, getState());
});

test("hasSavedProgress detects an existing save", () => {
  saveProgress();

  assert.equal(hasSavedProgress(), true);
});

test("saving again replaces the previous save", () => {
  saveProgress();

  updateState((state) => {
    state.journeyStarted = true;
    state.currentRoom = "lobby";
  });

  assert.equal(saveProgress(), true);

  const savedState = JSON.parse(storage.get(storageKey));

  assert.equal(savedState.journeyStarted, true);
  assert.equal(savedState.currentRoom, "lobby");
});

test("saved player progress is restored correctly", () => {
  updateState((state) => {
    state.journeyStarted = true;
    state.currentRoom = "material";
    state.player.traits = ["Creative", "Curious"];
    state.player.possessions = ["Notebook"];
    state.opening.mirror = true;
    state.opening.wardrobe = true;
    state.opening.journal = true;
  });

  const expectedState = getState();

  assert.equal(saveProgress(), true);

  resetState();

  assert.equal(loadProgress(), true);
  assert.deepEqual(getState(), expectedState);
});

test("saved answers and reflections are restored", () => {
  updateState((state) => {
    state.answers["family-photo"] = "family";
    state.answers["backpack"] = ["book", "notebook"];

    state.answers["bayanihan-practice"] = {
      value: "bayanihan",
      location: "community",
    };

    state.reflections["family-photo"] =
      "My family influences who I am.";

    state.growthPlan.goal = "Improve my study habits";
  });

  const expectedState = getState();

  assert.equal(saveProgress(), true);

  resetState();

  assert.equal(loadProgress(), true);
  assert.deepEqual(getState(), expectedState);
});

test("saved audio preferences are restored", () => {
  updateState((state) => {
    state.settings.musicEnabled = false;
    state.settings.soundEnabled = false;
    state.settings.musicVolume = 0.25;
    state.settings.soundVolume = 0.5;
  });

  const expectedSettings = getState().settings;

  assert.equal(saveProgress(), true);

  resetState();

  assert.equal(loadProgress(), true);
  assert.deepEqual(getState().settings, expectedSettings);
});

test("completed journey progress can be restored", () => {
  updateState((state) => {
    state.journeyStarted = true;
    state.journeyCompleted = true;
    state.currentRoom = "reflection";

    state.artifacts = [
      "memory-locket",
      "light-of-conscience",
      "emblem-of-identity",
      "pathfinders-stone",
      "badge-of-growth",
    ];

    state.finalReflection.meaning =
      "My purpose is to continue learning.";
  });

  const expectedState = getState();

  assert.equal(saveProgress(), true);

  resetState();

  assert.equal(loadProgress(), true);
  assert.deepEqual(getState(), expectedState);
});

test("clearing saved progress removes the save", () => {
  saveProgress();

  assert.equal(clearSavedProgress(), true);
  assert.equal(hasSavedProgress(), false);
  assert.equal(loadProgress(), false);
});

test("clearing a missing save succeeds safely", () => {
  assert.equal(clearSavedProgress(), true);
  assert.equal(hasSavedProgress(), false);
});

test("clearing saved progress does not reset current state", () => {
  updateState((state) => {
    state.journeyStarted = true;
  });

  saveProgress();

  const previousState = getState();

  assert.equal(clearSavedProgress(), true);
  assert.deepEqual(getState(), previousState);
});

test("corrupted JSON is rejected safely", () => {
  const previousState = getState();

  storage.set(storageKey, "{invalid-json");

  assert.equal(loadProgress(), false);
  assert.deepEqual(getState(), previousState);
});

test("an incompatible save version is rejected", () => {
  const savedState = getState();

  savedState.version = 999;

  assertInvalidSave(savedState);
});

test("missing required state properties are rejected", () => {
  const savedState = getState();

  delete savedState.player;

  assertInvalidSave(savedState);
});

test("missing nested properties are rejected", () => {
  const savedState = getState();

  delete savedState.settings.musicVolume;

  assertInvalidSave(savedState);
});

test("incorrect boolean values are rejected", () => {
  const savedState = getState();

  savedState.journeyStarted = "true";

  assertInvalidSave(savedState);
});

test("incorrect numeric values are rejected", () => {
  const savedState = getState();

  savedState.settings.musicVolume = "0.4";

  assertInvalidSave(savedState);
});

test("incorrect array structures are rejected", () => {
  const savedState = getState();

  savedState.artifacts = {};

  assertInvalidSave(savedState);
});

test("arrays containing non-string values are rejected", () => {
  const savedState = getState();

  savedState.player.traits = ["Creative", 123];

  assertInvalidSave(savedState);
});

test("null nested objects are rejected", () => {
  const savedState = getState();

  savedState.galleries = null;

  assertInvalidSave(savedState);
});

test("invalid root state structures are rejected", () => {
  for (const invalidState of [null, [], 123, "invalid"]) {
    assertInvalidSave(invalidState);
  }
});

test("storage write failures are handled safely", () => {
  const previousState = getState();

  simulateWriteFailure = true;

  assert.equal(saveProgress(), false);
  assert.deepEqual(getState(), previousState);
});

test("storage read failures are handled safely", () => {
  const previousState = getState();

  simulateReadFailure = true;

  assert.equal(loadProgress(), false);
  assert.deepEqual(getState(), previousState);
});

test("saved progress checks handle storage failures", () => {
  simulateReadFailure = true;

  assert.equal(hasSavedProgress(), false);
});

test("storage removal failures are handled safely", () => {
  saveProgress();

  simulateRemoveFailure = true;

  assert.equal(clearSavedProgress(), false);
  assert.equal(hasSavedProgress(), true);
});