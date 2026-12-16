/**
 * stores information about collectible gallery artifacts.
 */

export const artifacts = {
    "memory-locket": {
        id: "memory-locket",
        gallery: "material",
        name: "Memory Locket",
        image: "./assets/artifacts/memory-locket.png",
        description: "A reminder that possessions can represent meaningful experiences, but they do not determine your worth."
    },

    "light-of-conscience": {
        id: "light-of-conscience",
        gallery: "spiritual",
        name: "Light of Conscience",
        image: "./assets/artifacts/light-of-conscience.png",
        description: "A symbol of the beliefs and values that guide your decisions."
    },

    "emblem-of-identity": {
        id: "emblem-of-identity",
        gallery: "filipino",
        name: "Emblem of Identity",
        image: "./assets/artifacts/emblem-of-identity.png",
        description: "A reminder of the culture, traditions, and values that shape your Filipino identity."
    },

    "pathfinders-stone": {
        id: "pathfinders-stone",
        gallery: "meaning",
        name: "Pathfinder's Stone",
        image: "./assets/artifacts/pathfinders-stone.png",
        description: "A symbol of finding purpose, direction, and meaning in life's experiences."
    },

    "badge-of-growth": {
        id: "badge-of-growth",
        gallery: "growth",
        name: "Badge of Growth",
        image: "./assets/artifacts/badge-of-growth.png",
        description: "A reminder that personal development is a continuous journey of learning and improvement."
    }
};

export function getArtifact(artifactId) {
    return artifacts[artifactId] ?? null;
}

export function getGalleryArtifact(galleryId) {
    return Object.values(artifacts).find(
        (artifact) => artifact.gallery === galleryId
    ) ?? null;
}