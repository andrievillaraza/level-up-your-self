export const rooms = {
    lobby: {
        id: "lobby",
        name: "Museum Lobby",
        background: "./assets/backgrounds/lobby.png",
        hotspots: [
            {
                id: "material-door",
                label: "Enter Material Self",
                type: "navigation",
                target: "material",
                x: 43.7,
                y: 26,
                width: 13.6,
                height: 39.5
            },
            {
                id: "lobby-statue",
                label: "Inspect statue",
                type: "exhibit",
                x: 60.5,
                y: 32.5,
                width: 6.5,
                height: 33,
                exhibit: {
                    title: "The Human Self",
                    description: "Welcome to the museum. Explore its galleries to discover different dimensions of yourself."
                }
            }
        ]
    },

    material: {
        id: "material",
        name: "Material Self",
        background: "./assets/backgrounds/material.png",
        hotspots: [
            {
                id: "exit-door",
                label: "Return to lobby",
                type: "navigation",
                target: "lobby",
                x: 43.8,
                y: 25.8,
                width: 12.5,
                height: 42.2
            },
            {
                id: "mirror",
                label: "Inspect mirror",
                type: "exhibit",
                x: 4.2,
                y: 26,
                width: 13,
                height: 62,
                exhibit: {
                    title: "Appearance and Identity",
                    description: "Our physical appearance can influence how we perceive ourselves, but it does not define our entire identity."
                }
            },
            {
                id: "display-cabinet",
                label: "Inspect personal belongings",
                type: "exhibit",
                x: 16.2,
                y: 42,
                width: 16,
                height: 35.5,
                exhibit: {
                    title: "Personal Possessions",
                    description: "Our belongings may reflect our interests, memories, experiences, and personal values."
                }
            },
            {
                id: "mannequin",
                label: "Inspect clothing",
                type: "exhibit",
                x: 64.3,
                y: 31,
                width: 8,
                height: 40,
                exhibit: {
                    title: "Clothing and Self-Expression",
                    description: "Clothing can be a way of expressing our personality, preferences, and sense of identity."
                }
            }
        ]
    },

    spiritual: {
        id: "spiritual",
        name: "Spiritual Self",
        background: "./assets/backgrounds/spiritual.png",
        hotspots: []
    },

    filipino: {
        id: "filipino",
        name: "Filipino Identity",
        background: "./assets/backgrounds/filipino.png",
        hotspots: []
    },

    meaning: {
        id: "meaning",
        name: "Meaning of Life",
        background: "./assets/backgrounds/meaning.png",
        hotspots: []
    },

    growth: {
        id: "growth",
        name: "Personal Development",
        background: "./assets/backgrounds/growth.png",
        hotspots: []
    }
};

export const initialRoom = "lobby";