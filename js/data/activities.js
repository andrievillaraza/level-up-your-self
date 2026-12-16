/**
 * stores the questions and activities for each exhibit.
 */

export const activities = {
  "family-photo-activity": {
    id: "family-photo-activity",
    type: "single-choice",
    title: "Memories and Identity",
    question: "Why is a family photo part of your Material Self?",
    options: [
      {
        id: "a",
        text: "Because it represents relationships and shared memories.",
      },
      {
        id: "b",
        text: "Because it determines a person's worth.",
      },
      {
        id: "c",
        text: "Because it is an expensive possession.",
      },
    ],
    correctAnswer: "a",
  },

  "backpack-activity": {
    id: "backpack-activity",
    type: "drag-and-drop",
    title: "What's in Your Bag?",
    question: "Choose three objects that represent you.",
    requiredCount: 3,
    items: [
      {
        id: "notebook",
        text: "Notebook",
        image: "./assets/objects/material/items/notebook.png",
      },
      {
        id: "headphones",
        text: "Headphones",
        image: "./assets/objects/material/items/headphones.png",
      },
      {
        id: "photo",
        text: "Photograph",
        image: "./assets/objects/material/items/photograph.png",
      },
      {
        id: "phone",
        text: "Phone",
        image: "./assets/objects/material/items/phone.png",
      },
      {
        id: "book",
        text: "Book",
        image: "./assets/objects/material/items/book.png",
      },
      {
        id: "keychain",
        text: "Keychain",
        image: "./assets/objects/material/items/keychain.png",
      },
    ],
    categories: [
      { id: "memory", text: "A memory" },
      { id: "relationship", text: "A relationship" },
      { id: "preference", text: "A preference" },
      { id: "routine", text: "A routine" },
    ],
    allowNote: true,
  },

  "keepsake-box-activity": {
    id: "keepsake-box-activity",
    type: "single-choice",
    title: "Beyond Possessions",
    question:
      "Which statement best describes our relationship with possessions?",
    options: [
      {
        id: "a",
        text: "Our possessions completely define who we are.",
      },
      {
        id: "b",
        text: "Possessions can reflect our identity, but they do not determine our worth.",
      },
      {
        id: "c",
        text: "People with more possessions are more valuable.",
      },
    ],
    correctAnswer: "b",
  },

  "compass-activity": {
    id: "compass-activity",
    type: "matching",
    title: "Values in Action",
    question: "Match each value to the situation that best represents it.",

    items: [
      { id: "kindness", text: "Kindness" },
      { id: "honesty", text: "Honesty" },
      { id: "respect", text: "Respect" },
      { id: "compassion", text: "Compassion" },
      { id: "responsibility", text: "Responsibility" },
    ],

    targets: [
      {
        id: "situation-1",
        text: "Admitting a mistake even when nobody noticed.",
        correctItem: "honesty",
      },
      {
        id: "situation-2",
        text: "Listening to someone whose beliefs differ from yours.",
        correctItem: "respect",
      },
      {
        id: "situation-3",
        text: "Completing your assigned duties without being reminded.",
        correctItem: "responsibility",
      },
      {
        id: "situation-4",
        text: "Comforting someone who is experiencing grief.",
        correctItem: "compassion",
      },
      {
        id: "situation-5",
        text: "Offering to share your school supplies with a classmate.",
        correctItem: "kindness",
      },
    ],
  },

  "notebook-activity": {
    id: "notebook-activity",
    type: "sorting",
    title: "Knowing Yourself",
    question:
      "Classify each statement as a strength or an area for improvement.",

    categories: [
      {
        id: "strength",
        text: "Strengths",
      },
      {
        id: "improvement",
        text: "Areas for Improvement",
      },
    ],

    items: [
      {
        id: "statement-1",
        text: "Managing time effectively",
        correctCategory: "strength",
      },
      {
        id: "statement-2",
        text: "Frequently procrastinating",
        correctCategory: "improvement",
      },
      {
        id: "statement-3",
        text: "Working well with others",
        correctCategory: "strength",
      },
      {
        id: "statement-4",
        text: "Giving up easily when facing challenges",
        correctCategory: "improvement",
      },
      {
        id: "statement-5",
        text: "Being willing to learn from mistakes",
        correctCategory: "strength",
      },
      {
        id: "statement-6",
        text: "Avoiding constructive feedback",
        correctCategory: "improvement",
      },
    ],
  },

  "goal-board-activity": {
    id: "goal-board-activity",
    type: "single-choice",
    title: "Setting Achievable Goals",
    question:
      "Which of the following is an example of a realistic and achievable personal goal?",

    options: [
      {
        id: "a",
        text: "Become successful overnight without making any changes.",
      },
      {
        id: "b",
        text: "Study for 30 minutes every day for the next two weeks.",
      },
      {
        id: "c",
        text: "Never make another mistake in my life.",
      },
      {
        id: "d",
        text: "Improve everything about myself immediately.",
      },
    ],

    correctAnswer: "b",
  },

  "lantern-activity": {
    id: "lantern-activity",
    type: "decision",
    title: "The Light of Your Choices",
    question: "Consider the situation and choose how you would respond.",

    scenario:
      "You notice that one of your classmates is struggling with a difficult assignment and appears discouraged.",

    options: [
      {
        id: "help",
        text: "Offer to help them understand the assignment.",
      },
      {
        id: "listen",
        text: "Ask how they are feeling and listen to them.",
      },
      {
        id: "guide",
        text: "Encourage them to seek guidance from the instructor.",
      },
      {
        id: "later",
        text: "Offer to help after finishing your own responsibilities.",
      },
    ],

    values: [
      { id: "kindness", text: "Kindness" },
      { id: "compassion", text: "Compassion" },
      { id: "respect", text: "Respect" },
      { id: "responsibility", text: "Responsibility" },
      { id: "honesty", text: "Honesty" },
    ],
  },

  "heart-activity": {
    id: "heart-activity",
    type: "single-choice",
    title: "Respecting Different Beliefs",
    question:
      "How should you respond to someone whose spiritual beliefs differ from yours?",

    options: [
      {
        id: "a",
        text: "Pressure them to accept your beliefs.",
      },
      {
        id: "b",
        text: "Respect their beliefs even when they differ from your own.",
      },
      {
        id: "c",
        text: "Avoid interacting with them completely.",
      },
      {
        id: "d",
        text: "Assume their beliefs are less important than yours.",
      },
    ],

    correctAnswer: "b",
  },

  "growing-plant-activity": {
    id: "growing-plant-activity",
    type: "single-choice",
    title: "Developing a Growth Mindset",
    question:
      "Which response demonstrates a growth mindset when facing a difficult challenge?",

    options: [
      {
        id: "a",
        text: "I failed, so I should stop trying.",
      },
      {
        id: "b",
        text: "My abilities can never improve.",
      },
      {
        id: "c",
        text: "I can learn from my mistakes and improve through practice.",
      },
      {
        id: "d",
        text: "I should only attempt things I already know how to do.",
      },
    ],

    correctAnswer: "c",
  },

  "parol-activity": {
    id: "parol-activity",
    type: "single-choice",
    title: "Traditions and Identity",
    question: "What do cultural traditions teach us about Filipino identity?",

    options: [
      {
        id: "a",
        text: "All Filipinos must celebrate the same traditions.",
      },
      {
        id: "b",
        text: "Traditions reflect our cultural heritage, but practices may differ across families and communities.",
      },
      {
        id: "c",
        text: "Our cultural traditions never change.",
      },
      {
        id: "d",
        text: "Traditions have no influence on our identity.",
      },
    ],

    correctAnswer: "b",
  },

  "bayanihan-activity": {
    id: "bayanihan-activity",
    type: "matching",
    title: "Filipino Values in Action",
    question: "Match each Filipino value to its corresponding practice.",

    items: [
      { id: "bayanihan", text: "Bayanihan" },
      { id: "paggalang", text: "Paggalang" },
      { id: "malasakit", text: "Malasakit" },
      { id: "katapatan", text: "Katapatan" },
    ],

    targets: [
      {
        id: "practice-1",
        text: "Returning something you borrowed and being truthful about its condition.",
        correctItem: "katapatan",
      },
      {
        id: "practice-2",
        text: "Working together as a community to help a family in need.",
        correctItem: "bayanihan",
      },
      {
        id: "practice-3",
        text: "Showing consideration when speaking to elders and other people.",
        correctItem: "paggalang",
      },
      {
        id: "practice-4",
        text: "Showing genuine concern for someone experiencing difficulties.",
        correctItem: "malasakit",
      },
    ],
  },

  "regional-textile-activity": {
    id: "regional-textile-activity",
    type: "textile-matching",
    title: "Threads of Filipino Identity",
    question:
      "Match each traditional textile to a community or region associated with its weaving tradition.",

    items: [
      { id: "tnalak", text: "T'nalak" },
      { id: "inabel", text: "Inabel" },
      { id: "pis-syabit", text: "Pis Syabit" },
    ],

    targets: [
      {
        id: "region-1",
        text: "Ilocos Region",
        correctItem: "inabel",
      },
      {
        id: "region-2",
        text: "Tausug communities of Sulu",
        correctItem: "pis-syabit",
      },
      {
        id: "region-3",
        text: "T'boli communities of South Cotabato",
        correctItem: "tnalak",
      },
    ],
  },

  "pathway-activity": {
    id: "pathway-activity",
    type: "multiple-choice",
    title: "Discovering Your Purpose",
    question:
      "Choose the areas of life that give you a sense of purpose and meaning.",

    options: [
      { id: "relationships", text: "Relationships and loved ones" },
      { id: "learning", text: "Learning and discovering new things" },
      { id: "helping", text: "Helping other people" },
      { id: "creativity", text: "Expressing myself through creativity" },
      { id: "goals", text: "Working toward personal goals" },
      { id: "community", text: "Contributing to my community" },
    ],

    maxSelections: 3,
  },

  "star-activity": {
    id: "star-activity",
    type: "matching",
    title: "Understanding Meaning",
    question:
      "Match each dimension of meaning in life to its corresponding description.",

    items: [
      { id: "coherence", text: "Coherence" },
      { id: "purpose", text: "Purpose" },
      { id: "significance", text: "Significance" },
    ],

    targets: [
      {
        id: "dimension-1",
        text: "Having meaningful goals and a sense of direction in life.",
        correctItem: "purpose",
      },
      {
        id: "dimension-2",
        text: "Feeling that your existence matters and has value.",
        correctItem: "significance",
      },
      {
        id: "dimension-3",
        text: "Being able to make sense of your life and experiences.",
        correctItem: "coherence",
      },
    ],
  },

  "bridge-activity": {
    id: "bridge-activity",
    type: "single-choice",
    title: "Finding Meaning Through Challenges",
    question:
      "How can love, courage, and difficult experiences influence our sense of meaning in life?",

    options: [
      {
        id: "a",
        text: "A meaningful life must be free from difficulties.",
      },
      {
        id: "b",
        text: "Our purpose must remain the same throughout our lives.",
      },
      {
        id: "c",
        text: "Supportive relationships, courageous choices, and learning from challenges can help us discover new meaning.",
      },
      {
        id: "d",
        text: "Success and material wealth are the only sources of meaning.",
      },
    ],

    correctAnswer: "c",
  },
};

export function getActivity(activityId) {
  return activities[activityId] ?? null;
}
