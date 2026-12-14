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
    ending: "ending.mp3"
};

const soundEffects = {
    click: "click.mp3",
    door: "door.mp3",
    correct: "correct.mp3",
    incorrect: "incorrect.mp3",
    artifact: "artifact.mp3",
    journal: "journal.mp3",
    unlock: "unlock.mp3",
    complete: "complete.mp3"
};

const music = new Audio();

music.loop = true;
music.preload = "none";

let currentTrack = null;
let audioUnlocked = false;
let transitionId = 0;
let fadeTimer = null;

const activeEffects = new Set();

function getAudioSettings() {
    const { settings } = getState();

    return {
        musicEnabled: settings.musicEnabled,
        soundEnabled: settings.soundEnabled,
        musicVolume: settings.musicVolume ?? 0.4,
        soundVolume: settings.soundVolume ?? 0.7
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

    if (currentTrack === track && !music.paused) {
        return;
    }

    const id = ++transitionId;

    fadeVolume(0, 300, () => {
        if (id !== transitionId) return;

        music.pause();

        if (currentTrack !== track) {
            music.src = track;
            currentTrack = track;
        }

        if (!settings.musicEnabled || !audioUnlocked) {
            return;
        }

        music.volume = 0;

        music.play()
            .then(() => {
                if (id !== transitionId) return;

                fadeVolume(
                    getAudioSettings().musicVolume,
                    500
                );
            })
            .catch(() => {
                console.warn(
                    "Background music unavailable:",
                    filename
                );
            });
    });
}

function fadeVolume(target, duration, onComplete) {
    clearInterval(fadeTimer);

    const start = music.volume;
    const difference = target - start;
    const steps = 20;

    let step = 0;

    fadeTimer = setInterval(() => {
        step++;

        music.volume = Math.min(
            1,
            Math.max(
                0,
                start + difference * (step / steps)
            )
        );

        if (step >= steps) {
            clearInterval(fadeTimer);
            fadeTimer = null;

            if (typeof onComplete === "function") {
                onComplete();
            }
        }
    }, duration / steps);
}

export function stopMusic() {
    transitionId++;

    fadeVolume(0, 300, () => {
        music.pause();
    });
}

export function playSound(effectId) {
    const settings = getAudioSettings();
    const filename = soundEffects[effectId];

    if (
        !audioUnlocked ||
        !settings.soundEnabled ||
        !filename
    ) {
        return;
    }

    const effect = new Audio(
        `./assets/audio/sfx/${filename}`
    );

    effect.volume = settings.soundVolume;

    activeEffects.add(effect);

    function releaseEffect() {
        activeEffects.delete(effect);
    }

    effect.addEventListener(
        "ended",
        releaseEffect,
        { once: true }
    );

    effect.addEventListener(
        "error",
        releaseEffect,
        { once: true }
    );

    effect.play().catch(releaseEffect);
}

export function applyAudioSettings() {
    const settings = getAudioSettings();

    transitionId++;
    clearInterval(fadeTimer);

    music.volume = settings.musicVolume;

    if (!settings.musicEnabled) {
        music.pause();
    } else if (audioUnlocked && currentTrack) {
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