import {
    initializeNavigation,
    navigateTo
} from "./core/navigation.js";

import {
    initializeExhibit,
    openExhibit
} from "./components/exhibit.js";

import { setHotspotDebug } from "./core/hotspots.js";

function handleInteraction(hotspot) {
    switch (hotspot.type) {
        case "navigation":
            navigateTo(hotspot.target);
            break;

        case "exhibit":
            openExhibit(hotspot.exhibit);
            break;

        default:
            console.warn(`Unknown hotspot type: ${hotspot.type}`);
    }
}

function initializeApp() {
    initializeExhibit();
    initializeNavigation(handleInteraction);

    setHotspotDebug(true);
}

initializeApp();