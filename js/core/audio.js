/**
 * manages background music, sound effects, and audio settings.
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

const music = new Audio();

music.loop = true;
music.preload = "none";

let currentTrack = null;
let audioUnlocked = false;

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

export function unlockAudio() {
  audioUnlocked = true;
}

export function playMusic(roomId) {
  const filename = musicTracks[roomId];

  if (!filename) return;

  const track = `./assets/audio/music/${filename}`;
  const settings = getAudioSettings();

  if (unavailableAudio.has(track)) {
    music.pause();
    currentTrack = null;
    return;
  }

  if (currentTrack !== track) {
    music.pause();
    currentTrack = track;
    music.src = track;
  }

  music.volume = settings.musicVolume;

  if (!audioUnlocked || !settings.musicEnabled) {
    music.pause();
    return;
  }

  if (music.paused) {
    music.play().catch(() => {
      console.warn("Background music unavailable:", filename);
    });
  }
}

export function stopMusic() {
  music.pause();
  music.currentTime = 0;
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

  music.volume = settings.musicVolume;

  if (!settings.musicEnabled) {
    music.pause();
  } else if (
    audioUnlocked &&
    currentTrack &&
    !unavailableAudio.has(currentTrack) &&
    music.paused
  ) {
    music.play().catch(() => {
      console.warn("Unable to resume music.");
    });
  }

  activeEffects.forEach((effect) => {
    effect.volume = settings.soundVolume;

    if (!settings.soundEnabled) {
      effect.pause();
      activeEffects.delete(effect);
    }
  });
}
