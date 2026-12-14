/** manages the player's game state, answers, and progress. */

function createInitialState() {
    return {
        version: 1,
        currentRoom: "opening",
        journeyStarted: false,
        journeyCompleted: false,

        player: {
            traits: [],
            possessions: []
        },

        opening: {
            mirror: false,
            wardrobe: false,
            journal: false
        },

        galleries: {
            material: {
                completed: false,
                completedExhibits: []
            },
            spiritual: {
                completed: false,
                completedExhibits: []
            },
            filipino: {
                completed: false,
                completedExhibits: []
            },
            meaning: {
                completed: false,
                completedExhibits: []
            },
            growth: {
                completed: false,
                completedExhibits: []
            }
        },

        artifacts: [],
        answers: {},
        reflections: {},

        growthPlan: {
            strength: "",
            improvement: "",
            goal: "",
            action: ""
        },

        finalReflection: {
            material: "",
            spiritual: [],
            filipino: {
                preserve: [],
                improve: ""
            },
            meaning: "",
            growth: {
                strengths: [],
                improvement: "",
                goal: "",
                deadline: ""
            }
        },

        settings: {
            musicEnabled: true,
            soundEnabled: true
        }
    };
}

let state = createInitialState();

export function getState() {
    return structuredClone(state);
}

export function updateState(updater) {
    const nextState = structuredClone(state);

    updater(nextState);

    state = nextState;

    return getState();
}

export function replaceState(savedState) {
    state = structuredClone(savedState);

    return getState();
}

export function resetState() {
    state = createInitialState();

    return getState();
}