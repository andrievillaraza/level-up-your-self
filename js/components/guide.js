/**
 * displays the museum guide and explains gameplay mechanics,
 * exhibit indicators, navigation, and journey completion.
 */

const dialog = document.getElementById("exhibit-dialog");
const title = document.getElementById("exhibit-title");
const content = document.getElementById("exhibit-content");

export function openGuide() {
  title.textContent = "How to Play";
  content.replaceChildren();

  const guide = document.createElement("div");
  guide.className = "museum-guide";

  const introduction = document.createElement("p");
  introduction.className = "guide-introduction";
  introduction.textContent =
    "Welcome to the Museum of Self-Discovery. Explore its rooms, interact with meaningful objects, and discover what makes you who you are.";

  guide.append(introduction);

  const starting = createSection(guide, "1. Begin Your Journey");

  appendDescription(
    starting,
    "Explore your first room and interact with the mirror, wardrobe, and journal. Complete these discoveries to enter the Central Gallery Hall.",
  );

  const exploring = createSection(guide, "2. Explore the Galleries");

  appendDescription(
    exploring,
    "Each gallery contains required and optional exhibits. Select an interactive object to discover its meaning, complete activities, and reflect on your experiences.",
  );

  appendGuideItem(
    exploring,
    "unexplored",
    "Required Exhibit",
    "Complete its activity and reflection to progress.",
  );

  appendGuideItem(
    exploring,
    "bonus",
    "Bonus Exhibit",
    "Discover additional insights. These exhibits are optional.",
  );

  appendGuideItem(
    exploring,
    "explored",
    "Completed Exhibit",
    "You have already completed this exhibit.",
  );

  const navigation = createSection(guide, "3. Find Your Way");

  appendGuideItem(
    navigation,
    "journal",
    "Journal",
    "Review your discoveries, answers, and personal reflections.",
  );

  appendGuideItem(
    navigation,
    "map",
    "Map",
    "View the museum and travel between unlocked rooms.",
  );

  appendGuideItem(
    navigation,
    "settings",
    "Settings",
    "Adjust music and sound effects or manage your journey.",
  );

  const completion = createSection(guide, "4. Complete Your Journey");

  appendGuideItem(
    completion,
    "completed",
    "Collect All Five Artifacts",
    "Complete the required exhibits in each gallery to earn its artifact.",
  );

  appendGuideItem(
    completion,
    "unlocked",
    "Room of Becoming",
    "Collect all five artifacts to unlock your final reflection.",
  );

  appendGuideItem(
    completion,
    "print",
    "My Self Map",
    "Complete your final reflection to create a personalized Self Map that you can print or keep as a screenshot.",
  );

  const reminder = document.createElement("p");
  reminder.className = "guide-reminder";
  reminder.textContent =
    "Your progress is saved automatically in this browser. Take your time, explore at your own pace, and answer honestly.";

  guide.append(reminder);

  content.append(guide);

  if (!dialog.open) {
    dialog.showModal();
  }
}

function createSection(container, heading) {
  const section = document.createElement("section");
  section.className = "guide-section";

  const title = document.createElement("h3");
  title.textContent = heading;

  section.append(title);
  container.append(section);

  return section;
}

function appendDescription(container, description) {
  const paragraph = document.createElement("p");
  paragraph.textContent = description;

  container.append(paragraph);
}

function appendGuideItem(container, iconName, label, description) {
  const item = document.createElement("div");
  item.className = "guide-item";

  const icon = document.createElement("img");
  icon.className = "guide-icon";
  icon.alt = "";
  icon.draggable = false;

  icon.addEventListener(
    "error",
    () => icon.remove(),
    { once: true },
  );

  icon.src = `./assets/icons/${iconName}.png`;

  const details = document.createElement("div");
  details.className = "guide-item-details";

  const heading = document.createElement("h4");
  heading.textContent = label;

  const paragraph = document.createElement("p");
  paragraph.textContent = description;

  details.append(heading, paragraph);
  item.append(icon, details);
  container.append(item);
}