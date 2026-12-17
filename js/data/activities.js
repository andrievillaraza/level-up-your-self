/**
 * stores the finalized questions and activities for each exhibit.
 */

export const activities = {
  "family-photo-activity": {
    id: "family-photo-activity",
    type: "single-choice",
    title: "Memories and Identity",
    question: "Why does a family photo count as part of your Material Self?",
    options: [
      {
        id: "a",
        text: "It shows how much your family owns.",
      },
      {
        id: "b",
        text: "It connects you to people and memories that are part of your personal world.",
      },
      {
        id: "c",
        text: "It is printed, and only printed photos can hold real memories.",
      },
      {
        id: "d",
        text: "It proves that your family decides everything about who you become.",
      },
    ],
    correctAnswer: "b",
    feedback:
      "William James included family in the Material Self. The photo matters because of the people and memories it connects you to, not because of its price.",
  },
  "backpack-activity": {
    id: "backpack-activity",
    type: "drag-and-drop",
    title: "What's in Your Bag?",
    question:
      "Drag three objects into the backpack. For each one, choose what it represents to you. You may add a short note.",
    requiredCount: 3,
    items: [
      {
        id: "notebook",
        text: "Notebook",
        image: "./assets/objects/material/items/notebook.png",
      },
      {
        id: "photo",
        text: "Family photo",
        image: "./assets/objects/material/items/photograph.png",
      },
      {
        id: "headphones",
        text: "Earphones",
        image: "./assets/objects/material/items/headphones.png",
      },
      {
        id: "book",
        text: "Book",
        image: "./assets/objects/material/items/book.png",
      },
      {
        id: "sketchpad",
        text: "Sketchpad",
        image: "./assets/objects/material/items/sketchpad.png",
      },
      {
        id: "water-bottle",
        text: "Water bottle",
        image: "./assets/objects/material/items/water-bottle.png",
      },
      {
        id: "keychain",
        text: "Keychain from a friend",
        image: "./assets/objects/material/items/keychain.png",
      },
      {
        id: "school-id",
        text: "School ID",
        image: "./assets/objects/material/items/school-id.png",
      },
      {
        id: "umbrella",
        text: "Umbrella",
        image: "./assets/objects/material/items/umbrella.png",
      },
      {
        id: "personal-charm",
        text: "Personal charm or faith item",
        image: "./assets/objects/material/items/personal-charm.png",
      },
    ],
    categories: [
      {
        id: "memory",
        text: "A memory",
      },
      {
        id: "relationship",
        text: "A relationship",
      },
      {
        id: "preference",
        text: "A preference",
      },
      {
        id: "routine",
        text: "A routine",
      },
    ],
    allowNote: true,
    feedback:
      "Your bag tells a small part of your story. Two people can carry the same object for very different reasons.",
  },
  "keepsake-box-activity": {
    id: "keepsake-box-activity",
    type: "single-choice",
    title: "Beyond Possessions",
    question:
      "Which statement best describes the relationship between our things and who we are?",
    options: [
      {
        id: "a",
        text: "Our things decide our worth, so owning more makes us better people.",
      },
      {
        id: "b",
        text: "Our things have no connection at all to who we are.",
      },
      {
        id: "c",
        text: "Our things can reflect our memories and preferences, but they do not decide our worth.",
      },
      {
        id: "d",
        text: "Our things matter only when other people admire them.",
      },
    ],
    correctAnswer: "c",
    feedback:
      "Objects can tell part of your story, but they cannot tell all of it. Your worth does not depend on what you own.",
  },
  "compass-activity": {
    id: "compass-activity",
    type: "matching",
    title: "Values in Action",
    question: "Match each value with its everyday example.",
    items: [
      {
        id: "kindness",
        text: "Kindness",
      },
      {
        id: "honesty",
        text: "Honesty",
      },
      {
        id: "respect",
        text: "Respect",
      },
      {
        id: "compassion",
        text: "Compassion",
      },
      {
        id: "responsibility",
        text: "Responsibility",
      },
    ],
    targets: [
      {
        id: "situation-1",
        text: "Telling your teacher that you forgot an assignment instead of making up an excuse",
        correctItem: "honesty",
      },
      {
        id: "situation-2",
        text: "Letting someone finish speaking even when you disagree",
        correctItem: "respect",
      },
      {
        id: "situation-3",
        text: "Finishing your part of the group work on time",
        correctItem: "responsibility",
      },
      {
        id: "situation-4",
        text: "Staying with a friend who is sad and listening to them",
        correctItem: "compassion",
      },
      {
        id: "situation-5",
        text: "Inviting a new classmate to sit with your group",
        correctItem: "kindness",
      },
    ],
    feedback: "Values become easier to see when we turn them into actions.",
  },
  "notebook-activity": {
    id: "notebook-activity",
    type: "sorting",
    title: "Knowing Yourself",
    question: 'Sort each statement into "A strength" or "An area to improve."',
    categories: [
      {
        id: "strength",
        text: "A strength",
      },
      {
        id: "improvement",
        text: "An area to improve",
      },
    ],
    items: [
      {
        id: "statement-1",
        text: "I listen when a friend needs someone to talk to.",
        correctCategory: "strength",
      },
      {
        id: "statement-2",
        text: "I often start my work the night before it is due.",
        correctCategory: "improvement",
      },
      {
        id: "statement-3",
        text: "I keep trying when a lesson is difficult.",
        correctCategory: "strength",
      },
      {
        id: "statement-4",
        text: "I find it hard to ask for help when I am confused.",
        correctCategory: "improvement",
      },
      {
        id: "statement-5",
        text: "I can explain ideas in a simple way.",
        correctCategory: "strength",
      },
      {
        id: "statement-6",
        text: "I get distracted by my phone while studying.",
        correctCategory: "improvement",
      },
    ],
    feedback:
      "Everyone has both. Naming an area to improve is the first step toward changing it.",
  },
  "goal-board-activity": {
    id: "goal-board-activity",
    type: "single-choice",
    title: "Setting Achievable Goals",
    question: "Which goal is more realistic?",
    options: [
      {
        id: "a",
        text: "I will review my notes for 20 minutes after class on Monday, Wednesday, and Friday.",
      },
      {
        id: "b",
        text: "I will become the best student in every subject right away.",
      },
    ],
    correctAnswer: "a",
    feedback:
      "The first goal is clear and can be checked. You know what to do, when to do it, and when it is done.",
  },
  "lantern-activity": {
    id: "lantern-activity",
    type: "decision",
    title: "The Light of Your Choices",
    question: "What might you do?",
    scenario:
      "You notice a classmate having difficulty with a school task. You have your own work to finish, but you also have some time to help.",
    options: [
      {
        id: "help",
        text: "Help for a few minutes now, then go back to my own work.",
      },
      {
        id: "later",
        text: "Finish my work first, then help my classmate.",
      },
      {
        id: "listen",
        text: "Ask which part is difficult and share my notes about it.",
      },
      {
        id: "guide",
        text: "Invite another classmate so we can work through it together.",
      },
    ],
    values: [
      {
        id: "kindness",
        text: "Kindness",
      },
      {
        id: "responsibility",
        text: "Responsibility",
      },
      {
        id: "respect",
        text: "Respect",
      },
      {
        id: "compassion",
        text: "Compassion",
      },
    ],
    feedback:
      "More than one thoughtful response is possible. What matters is knowing which value guided you.",
  },
  "heart-activity": {
    id: "heart-activity",
    type: "single-choice",
    title: "Respecting Different Beliefs",
    question:
      "Your friend tells you about a belief that is different from yours. Which response shows kindness and respect?",
    options: [
      {
        id: "a",
        text: '"That is wrong. Let me tell you what to believe."',
      },
      {
        id: "b",
        text: '"Let\'s not talk about that. It makes no sense."',
      },
      {
        id: "c",
        text: '"You only believe that because your family told you to."',
      },
      {
        id: "d",
        text: '"I see it differently, but I want to understand. What does it mean to you?"',
      },
    ],
    correctAnswer: "d",
    feedback:
      "You can keep your own belief and still listen with respect. Asking and listening show that you care about the person.",
  },
  "growing-plant-activity": {
    id: "growing-plant-activity",
    type: "single-choice",
    title: "Developing a Growth Mindset",
    question:
      "You studied for a quiz but still got many items wrong. Which response best supports growth?",
    options: [
      {
        id: "a",
        text: '"I am just not smart enough for this subject."',
      },
      {
        id: "b",
        text: '"I will hide my score and forget about it."',
      },
      {
        id: "c",
        text: '"I will review my mistakes, ask for help, and try another way to study."',
      },
      {
        id: "d",
        text: '"Someone else got a lower score, so I do not need to change anything."',
      },
    ],
    correctAnswer: "c",
    feedback:
      "A mistake can show you what to practice next. Compare yourself with where you started, not with other people.",
  },
  "parol-activity": {
    id: "parol-activity",
    type: "single-choice",
    title: "Traditions and Identity",
    question: "Which statement about Filipino traditions is most accurate?",
    options: [
      {
        id: "a",
        text: "Filipino traditions differ across regions and communities, and not every Filipino practices each one.",
      },
      {
        id: "b",
        text: "All Filipino communities celebrate the same traditions in the same way.",
      },
      {
        id: "c",
        text: "Only traditions that never changed can be called Filipino.",
      },
      {
        id: "d",
        text: "Traditions from one region represent the whole country.",
      },
    ],
    correctAnswer: "a",
    feedback:
      "The parol is familiar to many Filipinos, but not everyone celebrates Christmas or makes a parol in the same way. Differences are part of being Filipino.",
  },
  "bayanihan-activity": {
    id: "bayanihan-activity",
    type: "matching",
    title: "Filipino Values in Action",
    question: "Match each value with its everyday example.",
    items: [
      {
        id: "bayanihan",
        text: "Bayanihan",
      },
      {
        id: "paggalang",
        text: "Paggalang",
      },
      {
        id: "malasakit",
        text: "Malasakit",
      },
      {
        id: "katapatan",
        text: "Katapatan",
      },
    ],
    targets: [
      {
        id: "practice-1",
        text: "A customer returns the extra change given by mistake",
        correctItem: "katapatan",
      },
      {
        id: "practice-2",
        text: "Neighbors clean the street together after a flood",
        correctItem: "bayanihan",
      },
      {
        id: "practice-3",
        text: "A student speaks politely to elders and listens when they talk",
        correctItem: "paggalang",
      },
      {
        id: "practice-4",
        text: "A student checks on an absent classmate and shares notes",
        correctItem: "malasakit",
      },
    ],
    feedback:
      "These values are not owned by one group or one place. They become real through what we do for others.",
    details: [
      "Bayanihan: helping one another as a community",
      "Paggalang: respect for others",
      "Malasakit: sincere concern that leads to action",
      "Katapatan: honesty and loyalty",
    ],
  },
  "regional-textile-activity": {
    id: "regional-textile-activity",
    type: "textile-matching",
    title: "Threads of Filipino Identity",
    question: "Drag each textile to the community known for weaving it.",
    mapImage: "./assets/objects/filipino/regional-map.png",
    items: [
      {
        id: "inabel",
        text: "Inabel (Binakael pattern)",
        image: "./assets/objects/filipino/textiles/inabel.png",
      },
      {
        id: "pina",
        text: "Piña",
        image: "./assets/objects/filipino/textiles/pina.png",
      },
      {
        id: "hablon",
        text: "Hablon",
        image: "./assets/objects/filipino/textiles/hablon.png",
      },
      {
        id: "tnalak",
        text: "T'nalak",
        image: "./assets/objects/filipino/textiles/tnalak.png",
      },
      {
        id: "pis-syabit",
        text: "Pis syabit",
        image: "./assets/objects/filipino/textiles/pis-syabit.png",
      },
    ],
    targets: [
      {
        id: "region-1",
        text: "Ilocano — Pinili, Ilocos Norte",
        correctItem: "inabel",
        x: 39.96,
        y: 22.65,
      },
      {
        id: "region-2",
        text: "Weaving families of Aklan — Aklan, Panay Island",
        correctItem: "pina",
        x: 67.97,
        y: 54.69,
      },
      {
        id: "region-3",
        text: "Hiligaynon and Kiniray-a — Miagao, Iloilo",
        correctItem: "hablon",
        x: 35.16,
        y: 65.62,
      },
      {
        id: "region-4",
        text: "T'boli — Lake Sebu, South Cotabato",
        correctItem: "tnalak",
        x: 73.47,
        y: 86.78,
      },
      {
        id: "region-5",
        text: "Tausug — Parang, Sulu",
        correctItem: "pis-syabit",
        x: 43,
        y: 88.49,
      },
    ],
    feedback:
      "Each cloth has a home community. Other communities may weave related cloths, so always check and credit the source.",
    details: [
      "Inabel (also abel): Handwoven Ilocano cloth. Traditional patterns include binakol and kusikos, a spiral form. (NCCA, n.d.-d)",
      "Piña: Handwoven from pineapple leaf fibers. Inscribed by UNESCO in 2023 on its Representative List of the Intangible Cultural Heritage of Humanity. (UNESCO, 2023; Department of Foreign Affairs, 2023)",
      'Hablon: The name comes from the Hiligaynon word habol, "to weave." It can mean both the weaving process and the finished cloth. (Philippine Commission on Women, 2013; Tatler Asia, n.d.)',
      "T'nalak: Woven from fine abaca fibers by T'boli women, traditionally in natural red, black, and white. Its making is guided by dreams, and the cloth is considered sacred. (NCCA, n.d.-c; DOST-PTRI, n.d.)",
      "Pis syabit: A traditional cloth tapestry worn as a head covering by the Tausug of Jolo. (NCCA, n.d.-b)",
    ],
  },
  "pathway-activity": {
    id: "pathway-activity",
    type: "multiple-choice",
    title: "Discovering Your Purpose",
    question: "Which areas feel meaningful to you? Choose up to three.",
    options: [
      {
        id: "relationships",
        text: "Relationships",
      },
      {
        id: "learning",
        text: "Learning",
      },
      {
        id: "helping",
        text: "Helping others",
      },
      {
        id: "creativity",
        text: "Creativity",
      },
      {
        id: "goals",
        text: "Personal goals",
      },
      {
        id: "community",
        text: "Community involvement",
      },
    ],
    maxSelections: 3,
    feedback:
      "Your choices show what matters to you now. They may stay the same or change, and both are okay.",
  },
  "star-activity": {
    id: "star-activity",
    type: "matching",
    title: "Understanding Meaning",
    question: "Match each idea with its meaning.",
    items: [
      {
        id: "coherence",
        text: "Coherence",
      },
      {
        id: "purpose",
        text: "Purpose",
      },
      {
        id: "significance",
        text: "Significance",
      },
    ],
    targets: [
      {
        id: "dimension-1",
        text: "Having aims or a direction",
        correctItem: "purpose",
      },
      {
        id: "dimension-2",
        text: "Feeling that my life matters",
        correctItem: "significance",
      },
      {
        id: "dimension-3",
        text: "Making sense of my experiences",
        correctItem: "coherence",
      },
    ],
    feedback:
      "The three ideas are connected. Understanding your experiences can help you find direction, and having direction can remind you that your life matters.",
  },
  "bridge-activity": {
    id: "bridge-activity",
    type: "single-choice",
    title: "Finding Meaning Through Challenges",
    question:
      "Which statement best describes how meaning can change as people grow?",
    options: [
      {
        id: "a",
        text: "Meaning is fixed when we are born and always stays the same.",
      },
      {
        id: "b",
        text: "Meaning can shift as we gain new experiences, relationships, and goals.",
      },
      {
        id: "c",
        text: "Meaning is lost for good when our plans change.",
      },
      {
        id: "d",
        text: "Meaning is something that only older people can have.",
      },
    ],
    correctAnswer: "b",
    feedback:
      "Changing your direction does not erase your past. It can add a new part to your story.",
  },
};

export function getActivity(activityId) {
  return activities[activityId] ?? null;
}
