/**
 * verifies game state initialization, updates,
 * data isolation, restoration, and reset behavior.
 */

import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";

import {
  getState,
  updateState,
  replaceState,
  resetState,
} from "../js/core/state.js";

beforeEach(() => {
  resetState();
});

test("initial state starts a new journey correctly", () => {
  const state = getState();

  assert.equal(state.version, 1);
  assert.equal(state.currentRoom, "opening");
  assert.equal(state.journeyStarted, false);
  assert.equal(state.journeyCompleted, false);
  assert.deepEqual(state.artifacts, []);
});

test("initial player discoveries are empty", () => {
  const state = getState();

  assert.deepEqual(state.player.traits, []);
  assert.deepEqual(state.player.possessions, []);

  assert.deepEqual(state.opening, {
    mirror: false,
    wardrobe: false,
    journal: false,
  });
});

test("all five galleries are initially incomplete", () => {
  const state = getState();

  assert.deepEqual(Object.keys(state.galleries), [
    "material",
    "spiritual",
    "filipino",
    "meaning",
    "growth",
  ]);

  for (const gallery of Object.values(state.galleries)) {
    assert.equal(gallery.completed, false);
    assert.deepEqual(gallery.completedExhibits, []);
  }
});

test("default audio preferences are correct", () => {
  const { settings } = getState();

  assert.deepEqual(settings, {
    musicEnabled: true,
    soundEnabled: true,
    musicVolume: 0.4,
    soundVolume: 0.7,
  });
});

test("updateState correctly updates player progress", () => {
  updateState((state) => {
    state.journeyStarted = true;
    state.player.traits.push("Creative");
    state.opening.mirror = true;
  });

  const state = getState();

  assert.equal(state.journeyStarted, true);
  assert.deepEqual(state.player.traits, ["Creative"]);
  assert.equal(state.opening.mirror, true);
});

test("getState prevents external state modification", () => {
  const snapshot = getState();

  snapshot.currentRoom = "growth";
  snapshot.player.traits.push("Creative");
  snapshot.artifacts.push("memory-locket");

  const actual = getState();

  assert.equal(actual.currentRoom, "opening");
  assert.deepEqual(actual.player.traits, []);
  assert.deepEqual(actual.artifacts, []);
});

test("updateState returns an independent snapshot", () => {
  const result = updateState((state) => {
    state.journeyStarted = true;
  });

  result.journeyStarted = false;

  assert.equal(getState().journeyStarted, true);
});

test("failed state updates preserve previous progress", () => {
  const previousState = getState();

  assert.throws(() => {
    updateState((state) => {
      state.currentRoom = "growth";
      throw new Error("Simulated update failure");
    });
  }, /Simulated update failure/);

  assert.deepEqual(getState(), previousState);
});

test("replaceState restores an existing state", () => {
  const savedState = getState();

  savedState.journeyStarted = true;
  savedState.currentRoom = "material";
  savedState.player.traits = ["Creative", "Curious"];

  replaceState(savedState);

  assert.deepEqual(getState(), savedState);
});

test("replaceState isolates the original saved data", () => {
  const savedState = getState();

  replaceState(savedState);

  savedState.player.traits.push("Responsible");

  assert.deepEqual(getState().player.traits, []);
});

test("resetState clears journey progress", () => {
  updateState((state) => {
    state.journeyStarted = true;
    state.journeyCompleted = true;
    state.currentRoom = "reflection";
    state.artifacts.push("memory-locket");
    state.player.traits.push("Creative");
    state.reflections.example = "My reflection";
  });

  resetState();

  const state = getState();

  assert.equal(state.journeyStarted, false);
  assert.equal(state.journeyCompleted, false);
  assert.equal(state.currentRoom, "opening");
  assert.deepEqual(state.artifacts, []);
  assert.deepEqual(state.player.traits, []);
  assert.deepEqual(state.reflections, {});
});