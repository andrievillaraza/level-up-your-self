/**
 * manages background music, smooth audio transitions,
 * sound effects, and player audio preferences.
 */

import { getState } from "./state.js";

const musicTracks = {
  menu: "menu.mp3",
  opening: "opening.mp3",
  lobby: "lobby.mp3",
  material: "material.mp3",
  spiritual: "spiritual.mp3",
  filipino: "filipino.mp3",
  meaning: "meaning.mp3",
  growth: "growth.mp3",
  reflection: "reflection.mp3",
  ending: "ending.mp3",
};

const soundEffects = {
  click: "click.mp3",
  door: "door.mp3",
  correct: "correct.mp3",
  incorrect: "incorrect.mp3",
  artifact: "artifact.mp3",
  journal: "journal.mp3",
  unlock: "unlock.mp3",
  complete: "complete.mp3",
};

const FADE_OUT_DURATION = 300;
const FADE_IN_DURATION = 500;

const music = new Audio();

music.loop = true;
music.preload = "none";

let currentTrack = null;
let requestedTrack = null;
let audioUnlocked = false;

let fadeFrame = null;
let transitionId = 0;
let fadeLevel = 1;

const activeEffects = new Set();
const unavailableAudio = new Set();

music.addEventListener("error", () => {
  if (currentTrack) {
    unavailableAudio.add(currentTrack);
  }
});

function getAudioSettings() {
  const { settings } = getState();

  return {
    musicEnabled: settings.musicEnabled ?? true,
    soundEnabled: settings.soundEnabled ?? true,
    musicVolume: settings.musicVolume ?? 0.4,
    soundVolume: settings.soundVolume ?? 0.7,
  };
}

function updateMusicVolume() {
  const { musicVolume } = getAudioSettings();

  music.volume = Math.max(0, Math.min(1, musicVolume * fadeLevel));
}

function cancelFade() {
  if (fadeFrame !== null) {
    cancelAnimationFrame(fadeFrame);
    fadeFrame = null;
  }
}

function fadeMusic(target, duration, onComplete) {
  cancelFade();

  const startLevel = fadeLevel;
  const startTime = performance.now();

  function animate(now) {
    const progress = Math.min((now - startTime) / duration, 1);

    fadeLevel = startLevel + (target - startLevel) * progress;

    updateMusicVolume();

    if (progress < 1) {
      fadeFrame = requestAnimationFrame(animate);
    } else {
      fadeFrame = null;

      if (typeof onComplete === "function") {
        onComplete();
      }
    }
  }

  fadeFrame = requestAnimationFrame(animate);
}

function startTrack(track, request) {
  if (request !== transitionId) return;

  const settings = getAudioSettings();

  music.pause();

  if (currentTrack !== track) {
    currentTrack = track;
    music.src = track;
  }

  fadeLevel = 0;
  updateMusicVolume();

  if (!audioUnlocked || !settings.musicEnabled || unavailableAudio.has(track)) {
    return;
  }

  music
    .play()
    .then(() => {
      if (request !== transitionId) return;

      fadeMusic(1, FADE_IN_DURATION);
    })
    .catch((error) => {
      if (request === transitionId && error.name !== "AbortError") {
        console.warn(
          "Unable to play background music:",
          track,
          error.name,
          error.message,
        );
      }
    });
}

export function unlockAudio() {
  audioUnlocked = true;

  const settings = getAudioSettings();

  if (
    !settings.musicEnabled ||
    !requestedTrack ||
    unavailableAudio.has(requestedTrack) ||
    !music.paused ||
    fadeFrame !== null
  ) {
    return;
  }

  const request = ++transitionId;

  startTrack(requestedTrack, request);
}

export function playMusic(roomId) {
  const filename = musicTracks[roomId];

  if (!filename) return;

  const track = `./assets/audio/music/${filename}`;
  const settings = getAudioSettings();

  if (
    requestedTrack === track &&
    currentTrack === track &&
    !music.paused &&
    audioUnlocked &&
    settings.musicEnabled
  ) {
    return;
  }

  requestedTrack = track;

  const request = ++transitionId;

  cancelFade();

  if (unavailableAudio.has(track)) {
    music.pause();
    currentTrack = null;
    return;
  }

  if (!audioUnlocked || !settings.musicEnabled) {
    music.pause();

    if (currentTrack !== track) {
      currentTrack = track;
      music.src = track;
    }

    fadeLevel = 1;
    updateMusicVolume();

    return;
  }

  if (currentTrack === track && !music.paused) {
    fadeMusic(1, FADE_IN_DURATION);
    return;
  }

  if (currentTrack && !music.paused) {
    fadeMusic(0, FADE_OUT_DURATION, () => {
      startTrack(track, request);
    });
  } else {
    startTrack(track, request);
  }
}

export function stopMusic() {
  transitionId++;

  cancelFade();

  music.pause();
  music.currentTime = 0;

  requestedTrack = null;
  fadeLevel = 1;

  updateMusicVolume();
}

export function playSound(effectId) {
  const settings = getAudioSettings();
  const filename = soundEffects[effectId];

  if (!audioUnlocked || !settings.soundEnabled || !filename) {
    return;
  }

  const source = `./assets/audio/sfx/${filename}`;

  if (unavailableAudio.has(source)) {
    return;
  }

  const effect = new Audio(source);

  effect.volume = settings.soundVolume;

  activeEffects.add(effect);

  function releaseEffect() {
    activeEffects.delete(effect);
  }

  effect.addEventListener("ended", releaseEffect, { once: true });

  effect.addEventListener(
    "error",
    () => {
      unavailableAudio.add(source);
      releaseEffect();
    },
    { once: true },
  );

  effect.play().catch(releaseEffect);
}

export function applyAudioSettings() {
  const settings = getAudioSettings();

  updateMusicVolume();

  if (!settings.musicEnabled) {
    transitionId++;

    cancelFade();
    music.pause();

    fadeLevel = 1;
    updateMusicVolume();
  } else if (
    audioUnlocked &&
    requestedTrack &&
    !unavailableAudio.has(requestedTrack) &&
    music.paused
  ) {
    const request = ++transitionId;

    cancelFade();

    startTrack(requestedTrack, request);
  }

  activeEffects.forEach((effect) => {
    effect.volume = settings.soundVolume;

    if (!settings.soundEnabled) {
      effect.pause();
      activeEffects.delete(effect);
    }
  });
}
