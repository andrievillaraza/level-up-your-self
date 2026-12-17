/**
 * stores the descriptions, lessons, illustrations, and reflection
 * questions of exhibits based on the finalized research content.
 */

export const exhibits = {
  "family-photo": {
    id: "family-photo",
    gallery: "material",
    title: "Family Photo Frame",
    image: "./assets/objects/material/family-photo.png",

    description:
      "A family photo holds more than faces. It keeps the people, places, and moments that helped shape us. Family may mean parents and relatives, or it may mean the guardians and friends who cared for us.",

    concept:
      "Our Material Self includes our body, clothing, family, home, and belongings. Family is part of it because we feel connected to the people we love, and what happens to them affects us too (James, 1890).",

    activityId: "family-photo-activity",

    reflection:
      "What object reminds you of an important person or experience?",

    required: true,
  },

  backpack: {
    id: "backpack",
    gallery: "material",
    title: "Backpack",
    image: "./assets/objects/material/backpack.png",

    description:
      "A student's backpack carries daily life: notebooks, baon, a charger, maybe a keychain from a friend. What we choose to carry can say something about our routines, preferences, and relationships.",

    concept:
      "Objects can show our preferences and carry our memories. Possessions can become part of our extended self because they help us express who we are and remember people, places, and experiences (Belk, 1988).",

    activityId: "backpack-activity",

    reflection:
      "What personal belongings are important to you, and why?",

    required: true,
  },

  "keepsake-box": {
    id: "keepsake-box",
    gallery: "material",
    title: "Keepsake Box",
    image: "./assets/objects/material/keepsake-box.png",

    description:
      "Inside the box are small things: a ticket, a letter, an old toy. They may not cost much, but each one can bring back a moment that someone wants to remember.",

    concept:
      "Possessions can hold memories and reflect who we are (Belk, 1988), but they do not determine a person's worth.",

    activityId: "keepsake-box-activity",

    reflection:
      "Do the things you own completely define who you are? Why or why not?",

    required: true,
  },

  mirror: {
    id: "mirror",
    gallery: "material",
    title: "Mirror",
    image: "./assets/objects/opening/mirror.png",

    description:
      "The mirror shows your reflection, but your self-image is also about how you see and describe yourself.",

    required: false,
  },

  wardrobe: {
    id: "wardrobe",
    gallery: "material",
    title: "Wardrobe",
    image: "./assets/objects/opening/wardrobe.png",

    description:
      "Clothes can show our preferences, culture, and mood. They are one way to express ourselves, but they do not tell the whole story.",

    required: false,
  },

  lantern: {
    id: "lantern",
    gallery: "spiritual",
    title: "The Lantern of Choices",
    image: "./assets/objects/spiritual/lantern.png",

    description:
      "A lantern does not remove all the darkness, but it gives enough light for the next step. Our values can work in the same way. They give us hope and guidance when we are unsure what to do.",

    concept:
      "Values are beliefs about what is important to us, and they guide what we do (Schwartz, 2012). They can include kindness, honesty, respect, faith, compassion, or responsibility.",

    activityId: "lantern-activity",

    reflection:
      "What values are most important to you?",

    required: true,
  },

  compass: {
    id: "compass",
    gallery: "spiritual",
    title: "The Compass of Values",
    image: "./assets/objects/spiritual/compass.png",

    description:
      "A compass does not choose the destination. It shows direction so that the traveler can decide. In the same way, our beliefs and principles can help us choose a path that feels right to us.",

    concept:
      "People understand spirituality in different ways. For some it is connected to religion, and for others it comes from values, reflection, or connection with others (Puchalski et al., 2014). Reflecting on what matters helps us decide thoughtfully.",

    activityId: "compass-activity",

    reflection:
      "How do your beliefs or principles influence your decisions?",

    required: true,
  },

  heart: {
    id: "heart",
    gallery: "spiritual",
    title: "The Heart of Understanding",
    image: "./assets/objects/spiritual/heart.png",

    description:
      "The heart stands for compassion, care, and kindness. It reminds us that caring for people does not require us to agree with them about everything.",

    concept:
      "Respect for different beliefs is part of our values. In Filipino psychology, kapwa means shared identity: the self and others are connected, so we treat the other person as a fellow human being (Pe-Pua & Protacio-Marcelino, 2000).",

    activityId: "heart-activity",

    reflection:
      "How can you show kindness or respect when someone has different beliefs from yours?",

    required: true,
  },

  "growing-tree": {
    id: "growing-tree",
    gallery: "spiritual",
    title: "The Tree of Beliefs",
    image: "./assets/objects/spiritual/growing-tree.png",

    description:
      "A tree grows slowly, and its roots are hidden. Our values also develop over time through family, community, learning, and experience.",

    required: false,
  },

  "balance-scale": {
    id: "balance-scale",
    gallery: "spiritual",
    title: "The Scale of Principles",
    image: "./assets/objects/spiritual/balance-scale.png",

    description:
      "A scale compares two sides before it settles. When a choice is difficult, we can pause, consider everyone affected, and think about what is fair.",

    required: false,
  },

  parol: {
  id: "parol",
  gallery: "filipino",
  title: "The Lantern of Traditions",
  image: "./assets/objects/filipino/parol.png",

    description:
      "The parol is a Christmas lantern, often shaped like a star, that is familiar in many Filipino communities. The star is commonly linked to the Star of Bethlehem.",

    community:
      "Christmas tradition in many Filipino communities. Featured local example: the giant lanterns of the City of San Fernando, Pampanga (VERA Files, n.d.).",

    concept:
      "Traditions, languages, food, and celebrations shape our identity, and they differ across regions and communities. In the 2020 census, no single ethnic group made up the majority of the population (Philippine Statistics Authority, 2023).",

    activityId: "parol-activity",

    reflection:
      "What Filipino tradition, language, food, or celebration is meaningful to you?",

    required: true,
  },

  bayanihan: {
  id: "bayanihan",
  gallery: "filipino",
  title: "The Spirit of Bayanihan",
  image: "./assets/objects/filipino/bayanihan.png",

    description:
      "Neighbors lift a house together and carry it to a new place. This is one well-known picture of bayanihan. Today, the same spirit can appear when people help after a storm, share food, or work on a community project.",

    community:
      "Cooperation is practiced in many communities and may have local names. In Ilocos, a system of shared community work is called tagnawa (Esguerra, 2019).",

    concept:
      "Community values are part of Filipino identity. Bayanihan is described as a custom of group work and mutual help (Ang, 1979). It connects with kapwa, or the shared identity of the self and others (Pe-Pua & Protacio-Marcelino, 2000).",

    activityId: "bayanihan-activity",

    reflection:
      "What have you learned from your family or community about being Filipino?",

    required: true,
  },

  "regional-textile": {
  id: "regional-textile",
  gallery: "filipino",
  title: "Threads of Heritage",
  image: "./assets/objects/filipino/regional-textile.png",

    description:
      "Woven cloth carries the skill and stories of the people who make it. Each textile here comes from a specific community, so its name, material, and patterns should be credited to that community.",

    concept:
      "Filipino communities are diverse. Learning about different regions helps us appreciate many ways of being Filipino.",

    activityId: "regional-textile-activity",

    reflection:
      "How can you show respect for Filipino cultures that are different from your own?",

    optionalReflection:
      "Why is it important to recognize the diversity of people and communities in the Philippines?",

    required: true,
  },

  "bahay-kubo": {
  id: "bahay-kubo",
  gallery: "filipino",
  title: "The Bahay Kubo",
  image: "./assets/objects/filipino/bahay-kubo.png",

    description:
      "The bahay kubo is a traditional house often made with light materials such as bamboo and nipa. Houses in the Philippines differ by place, climate, and period, so this is only one example.",

    required: false,
  },

  jeepney: {
  id: "jeepney",
  gallery: "filipino",
  title: "The Filipino Jeepney",
  image: "./assets/objects/filipino/jeepney.png",

    description:
      "The jeepney is a recognizable public vehicle, known for bright colors and hand-painted art. Its look and routes differ from place to place.",

    required: false,
  },

  pathway: {
    id: "pathway",
    gallery: "meaning",
    title: "The Pathway of Purpose",
    image: "./assets/objects/meaning/pathway.png",

    description:
      "The path divides into many directions, and no single road is right for everyone. Each choice can teach us something about what matters to us.",

    concept:
      "People find meaning in different parts of life, such as relationships, learning, helping others, creativity, faith, or goals. There is no single purpose that everyone must follow.",

    activityId: "pathway-activity",

    reflection:
      "What people, activities, or experiences make your life feel meaningful?",

    required: true,
  },

  star: {
    id: "star",
    gallery: "meaning",
    title: "The Guiding Star",
    image: "./assets/objects/meaning/star.png",

    description:
      "Travelers once looked at the stars to find their direction. Our hopes and dreams can guide us in a similar way, even when we have not reached them yet.",

    concept:
      "Meaning in life is often described through three connected ideas: coherence, purpose, and significance (Martela & Steger, 2016).",

    activityId: "star-activity",

    reflection:
      "What is one goal that matters to you right now?",

    required: true,
  },

  bridge: {
    id: "bridge",
    gallery: "meaning",
    title: "The Bridge of Courage",
    image: "./assets/objects/meaning/bridge.png",

    description:
      "A bridge connects where we are with where we are going. Moving to a new school, meeting new people, or starting a new dream can feel like crossing one.",

    concept:
      "A person's sense of meaning may change over time. Researchers have found differences between age groups in how much meaning people feel and how much they search for it (Steger et al., 2009).",

    activityId: "bridge-activity",

    reflection:
      "Can a person's purpose change as they grow older? Why do you think so?",

    required: true,
  },

  "open-door": {
    id: "open-door",
    gallery: "meaning",
    title: "The Door of Possibilities",
    image: "./assets/objects/meaning/open-door.png",

    description:
      "An open door can mean a new opportunity or a fresh start. We do not always know what is on the other side, but we can choose to take a look.",

    required: false,
  },

  mountain: {
    id: "mountain",
    gallery: "meaning",
    title: "The Mountain of Perseverance",
    image: "./assets/objects/meaning/mountain.png",

    description:
      "A mountain is climbed one step at a time. Some goals need effort, rest, and help from others.",

    required: false,
  },

  notebook: {
    id: "notebook",
    gallery: "growth",
    title: "The Notebook of Growth",
    image: "./assets/objects/opening/journal.png",

    description:
      "A journal keeps our thoughts in one place. When we look back, we can notice what we do well, what we find difficult, and how far we have come.",

    concept:
      "Self-awareness starts with recognizing what we do well and what we want to improve. An area to improve is not a permanent label, because abilities can be developed (Yeager & Dweck, 2012).",

    activityId: "notebook-activity",

    reflection:
      "What is one strength that helps you in your daily life?",

    required: true,
  },

  "growing-plant": {
    id: "growing-plant",
    gallery: "growth",
    title: "The Growing Plant",
    image: "./assets/objects/growth/growing-plant.png",

    description:
      "A plant does not grow in one day. It needs water, light, and time. People also need time and care, and everyone grows at a different pace.",

    concept:
      "Growth does not happen at the same speed for everyone. Students who believe that abilities can be developed tend to be more resilient when they face challenges (Yeager & Dweck, 2012).",

    activityId: "growing-plant-activity",

    reflection:
      "What can you learn from a mistake or challenge?",

    required: true,
  },

  "goal-board": {
    id: "goal-board",
    gallery: "growth",
    title: "The Goal Board",
    image: "./assets/objects/growth/goal-board.png",

    description:
      "A goal board turns a wish into a plan. Writing down a small and clear goal makes it easier to know what to do next.",

    concept:
      "A manageable action works better than a very broad goal. Specific goals give our effort a clear direction (Locke & Latham, 2002).",

    activityId: "goal-board-activity",

    growthPlanner: true,

    reflection:
      "What small action can you take this week to work toward a goal?",

    required: true,
  },

  bookshelf: {
    id: "bookshelf",
    gallery: "growth",
    title: "The Bookshelf of Learning",
    image: "./assets/objects/growth/bookshelf.png",

    description:
      "Each book is a chance to learn something new. Learning also happens through people, practice, and experience.",

    required: false,
  },

  "achievement-wall": {
    id: "achievement-wall",
    gallery: "growth",
    title: "The Wall of Achievements",
    image: "./assets/objects/growth/achievement-wall.png",

    description:
      "This wall celebrates effort and progress, not only medals. Finishing something difficult or trying again after a mistake also counts.",

    required: false,
  },
};

export function getExhibit(exhibitId) {
  return exhibits[exhibitId] ?? null;
}

export function getGalleryExhibits(galleryId) {
  return Object.values(exhibits).filter(
    (exhibit) => exhibit.gallery === galleryId,
  );
}