/**
 * verifies opening discoveries, exhibit completion,
 * artifact collection, room unlocking, and save failure recovery.
 */

import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";

import { getState, resetState } from "../js/core/state.js";

import {
  completeOpeningObject,
  isOpeningComplete,
  completeExhibit,
  isExhibitComplete,
  isGalleryComplete,
  getGalleryProgress,
  getOverallProgress,
  areAllGalleriesComplete,
  isRoomUnlocked,
} from "../js/core/progress.js";

const galleryRequirements = {
  material: {
    exhibits: ["family-photo", "backpack", "keepsake-box"],
    artifact: "memory-locket",
  },
  spiritual: {
    exhibits: ["lantern", "compass", "heart"],
    artifact: "light-of-conscience",
  },
  filipino: {
    exhibits: ["parol", "bayanihan", "regional-textile"],
    artifact: "emblem-of-identity",
  },
  meaning: {
    exhibits: ["pathway", "star", "bridge"],
    artifact: "pathfinders-stone",
  },
  growth: {
    exhibits: ["notebook", "growing-plant", "goal-board"],
    artifact: "badge-of-growth",
  },
};

const storage = new Map();

let simulateSaveFailure = false;

Object.defineProperty(globalThis, "localStorage", {
  configurable: true,
  value: {
    getItem(key) {
      return storage.get(key) ?? null;
    },

    setItem(key, value) {
      if (simulateSaveFailure) {
        throw new Error("Simulated storage failure");
      }

      storage.set(key, String(value));
    },

    removeItem(key) {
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
  simulateSaveFailure = false;
});

function finishOpening() {
  for (const objectId of ["mirror", "wardrobe", "journal"]) {
    assert.equal(completeOpeningObject(objectId), true);
  }
}

function finishGallery(galleryId) {
  for (const exhibitId of galleryRequirements[galleryId].exhibits) {
    assert.equal(completeExhibit(galleryId, exhibitId), true);
  }
}

test("only the menu and opening room are initially unlocked", () => {
  assert.equal(isRoomUnlocked("menu"), true);
  assert.equal(isRoomUnlocked("opening"), true);
  assert.equal(isRoomUnlocked("lobby"), false);
  assert.equal(isRoomUnlocked("reflection"), false);

  for (const galleryId of Object.keys(galleryRequirements)) {
    assert.equal(isRoomUnlocked(galleryId), false);
  }
});

test("opening discoveries are initially incomplete", () => {
  assert.equal(isOpeningComplete(), false);
});

test("completing an opening object updates progress", () => {
  assert.equal(completeOpeningObject("mirror"), true);
  assert.equal(getState().opening.mirror, true);
  assert.equal(isOpeningComplete(), false);
});

test("invalid opening objects are rejected", () => {
  const previousState = getState();

  assert.equal(completeOpeningObject("invalid"), false);
  assert.deepEqual(getState(), previousState);
});

test("partial opening progress keeps the lobby locked", () => {
  completeOpeningObject("mirror");
  completeOpeningObject("wardrobe");

  assert.equal(isOpeningComplete(), false);
  assert.equal(isRoomUnlocked("lobby"), false);
});

test("all opening discoveries unlock the lobby and five galleries", () => {
  finishOpening();

  assert.equal(isOpeningComplete(), true);
  assert.equal(isRoomUnlocked("lobby"), true);

  for (const galleryId of Object.keys(galleryRequirements)) {
    assert.equal(isRoomUnlocked(galleryId), true);
  }

  assert.equal(isRoomUnlocked("reflection"), false);
});

test("each gallery initially has zero completed exhibits", () => {
  for (const galleryId of Object.keys(galleryRequirements)) {
    assert.deepEqual(getGalleryProgress(galleryId), {
      completed: 0,
      total: 3,
    });

    assert.equal(isGalleryComplete(galleryId), false);
  }
});

test("completing a required exhibit updates gallery progress", () => {
  finishOpening();

  assert.equal(completeExhibit("material", "family-photo"), true);
  assert.equal(isExhibitComplete("material", "family-photo"), true);

  assert.deepEqual(getGalleryProgress("material"), {
    completed: 1,
    total: 3,
  });
});

test("partial gallery completion does not award an artifact", () => {
  finishOpening();

  completeExhibit("material", "family-photo");
  completeExhibit("material", "backpack");

  assert.equal(isGalleryComplete("material"), false);
  assert.deepEqual(getState().artifacts, []);
});

test("completing all required exhibits awards the correct artifact", () => {
  finishOpening();

  for (const [galleryId, requirements] of Object.entries(
    galleryRequirements,
  )) {
    finishGallery(galleryId);

    assert.equal(isGalleryComplete(galleryId), true);
    assert.equal(
      getState().artifacts.includes(requirements.artifact),
      true,
    );

    assert.deepEqual(getGalleryProgress(galleryId), {
      completed: 3,
      total: 3,
    });
  }
});

test("repeated exhibit completion does not duplicate progress", () => {
  finishOpening();

  completeExhibit("material", "family-photo");
  completeExhibit("material", "family-photo");

  assert.deepEqual(getGalleryProgress("material"), {
    completed: 1,
    total: 3,
  });
});

test("repeated gallery completion does not duplicate artifacts", () => {
  finishOpening();

  finishGallery("material");
  finishGallery("material");

  assert.deepEqual(getState().artifacts, ["memory-locket"]);
});

test("invalid gallery and exhibit identifiers are rejected", () => {
  const previousState = getState();

  assert.equal(completeExhibit("invalid", "family-photo"), false);
  assert.equal(completeExhibit("material", "invalid"), false);
  assert.equal(completeExhibit("material", "lantern"), false);

  assert.deepEqual(getState(), previousState);
});

test("unknown gallery progress returns null", () => {
  assert.equal(getGalleryProgress("invalid"), null);
  assert.equal(isGalleryComplete("invalid"), false);
  assert.equal(isExhibitComplete("invalid", "invalid"), false);
});

test("unknown rooms remain locked", () => {
  assert.equal(isRoomUnlocked("invalid"), false);
});

test("overall progress initially reports zero percent", () => {
  assert.deepEqual(getOverallProgress(), {
    completed: 0,
    total: 5,
    percentage: 0,
  });
});

test("one completed gallery represents twenty percent progress", () => {
  finishOpening();
  finishGallery("material");

  assert.deepEqual(getOverallProgress(), {
    completed: 1,
    total: 5,
    percentage: 20,
  });
});

test("four completed galleries do not unlock the final room", () => {
  finishOpening();

  finishGallery("material");
  finishGallery("spiritual");
  finishGallery("filipino");
  finishGallery("meaning");

  assert.equal(areAllGalleriesComplete(), false);
  assert.equal(isRoomUnlocked("reflection"), false);

  assert.deepEqual(getOverallProgress(), {
    completed: 4,
    total: 5,
    percentage: 80,
  });
});

test("all five completed galleries unlock the final room", () => {
  finishOpening();

  for (const galleryId of Object.keys(galleryRequirements)) {
    finishGallery(galleryId);
  }

  assert.equal(areAllGalleriesComplete(), true);
  assert.equal(isRoomUnlocked("reflection"), true);

  assert.deepEqual(getOverallProgress(), {
    completed: 5,
    total: 5,
    percentage: 100,
  });

  assert.equal(new Set(getState().artifacts).size, 5);
});

test("opening progress is restored when saving fails", () => {
  const previousState = getState();

  simulateSaveFailure = true;

  assert.equal(completeOpeningObject("mirror"), false);
  assert.deepEqual(getState(), previousState);
});

test("exhibit progress is restored when saving fails", () => {
  finishOpening();

  const previousState = getState();

  simulateSaveFailure = true;

  assert.equal(completeExhibit("material", "family-photo"), false);
  assert.deepEqual(getState(), previousState);
});

test("gallery completion and artifact collection roll back on save failure", () => {
  finishOpening();

  completeExhibit("material", "family-photo");
  completeExhibit("material", "backpack");

  const previousState = getState();

  simulateSaveFailure = true;

  assert.equal(completeExhibit("material", "keepsake-box"), false);
  assert.deepEqual(getState(), previousState);
  assert.equal(isGalleryComplete("material"), false);
  assert.deepEqual(getState().artifacts, []);
});