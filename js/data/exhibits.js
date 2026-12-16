/**
 * stores the descriptions, lessons, and reflection questions of exhibits.
 */

export const exhibits = {
  "family-photo": {
    id: "family-photo",
    gallery: "material",
    title: "Family Photo Frame",
    image: "./assets/objects/material/family-photo.png",
    description: "Represents family relationships and shared memories.",
    concept:
      "Our Material Self includes our body, clothing, family, home, and belongings.",
    activityId: "family-photo-activity",
    reflection: "What object reminds you of an important person or experience?",
    required: true,
  },

  backpack: {
    id: "backpack",
    gallery: "material",
    title: "Backpack",
    image: "./assets/objects/material/backpack.png",
    description: "Represents everyday student life and the things we carry.",
    concept: "Objects can show our preferences and carry memories.",
    activityId: "backpack-activity",
    reflection: "What personal belongings are important to you, and why?",
    required: true,
  },

  "keepsake-box": {
    id: "keepsake-box",
    gallery: "material",
    title: "Keepsake Box",
    image: "./assets/objects/material/keepsake-box.png",
    description:
      "Represents meaningful objects connected to memories and experiences.",
    concept:
      "Possessions can hold memories, but they do not determine our worth.",
    activityId: "keepsake-box-activity",
    reflection:
      "Do the things you own completely define who you are? Why or why not?",
    required: true,
  },

  mirror: {
    id: "mirror",
    gallery: "material",
    title: "Mirror",
    description: "Represents self-image and how we see ourselves.",
    required: false,
  },

  wardrobe: {
    id: "wardrobe",
    gallery: "material",
    title: "Wardrobe",
    description:
      "Represents clothing choices, preferences, and self-expression.",
    required: false,
  },

  compass: {
    id: "compass",
    gallery: "spiritual",
    title: "The Compass of Values",
    image: "./assets/objects/spiritual/compass.png",

    description:
      "A compass provides direction when we are unsure where to go. In the same way, our personal values guide us when making decisions.",

    concept:
      "The Spiritual Self involves the beliefs, principles, and values that give direction to our lives and influence how we treat others.",

    activityId: "compass-activity",

    reflection:
      "Which personal value guides your decisions the most, and how do you practice it in your everyday life?",

    required: true,
  },

  notebook: {
    id: "notebook",
    gallery: "growth",
    title: "The Notebook of Growth",

    description:
      "A notebook represents our ability to reflect on our experiences, recognize our strengths, and identify opportunities for improvement.",

    concept:
      "Personal development begins with self-awareness. Understanding our strengths and limitations helps us make intentional decisions toward becoming better versions of ourselves.",

    activityId: "notebook-activity",

    reflection:
      "What is one personal strength you are proud of, and what is one area you would like to improve?",

    required: true,
  },

  "goal-board": {
    id: "goal-board",
    gallery: "growth",
    title: "The Goal Board",

    description:
      "A goal board represents the future we want to work toward and the small steps we can take to achieve it.",

    concept:
      "Personal development requires self-awareness, realistic goal-setting, and consistent action. Meaningful improvement happens through achievable steps rather than immediate transformation.",

    activityId: "goal-board-activity",

    growthPlanner: true,

    required: true,
  },

  lantern: {
    id: "lantern",
    gallery: "spiritual",
    title: "The Lantern of Choices",
    image: "./assets/objects/spiritual/lantern.png",

    description:
      "A lantern provides light in moments of uncertainty. It symbolizes the beliefs and personal values that guide us when facing difficult decisions.",

    concept:
      "The Spiritual Self is reflected in our beliefs, values, sense of meaning, and ethical choices. These principles influence how we respond to situations and treat other people.",

    activityId: "lantern-activity",

    reflection:
      "Why did you choose that response, and how does it reflect the values you want to practice in your daily life?",

    required: true,
  },

  heart: {
    id: "heart",
    gallery: "spiritual",
    title: "The Heart of Understanding",
    image: "./assets/objects/spiritual/heart.png",

    description:
      "A heart symbolizes compassion, acceptance, and our ability to connect with people despite differences in beliefs.",

    concept:
      "Spiritual development involves understanding our own beliefs while respecting the beliefs, values, and perspectives of others.",

    activityId: "heart-activity",

    reflection:
      "How can you show respect toward people whose beliefs and values differ from your own?",

    required: true,
  },

  "growing-plant": {
    id: "growing-plant",
    gallery: "growth",
    title: "The Growing Plant",

    description:
      "A growing plant symbolizes gradual improvement. Like a plant that needs time and care, personal growth requires patience, effort, and consistency.",

    concept:
      "A growth mindset recognizes that abilities can develop through learning, practice, constructive feedback, and perseverance.",

    activityId: "growing-plant-activity",

    reflection:
      "Think of a challenge you have experienced. What did it teach you, and how can you use that lesson to improve yourself?",

    required: true,
  },

  parol: {
    id: "parol",
    gallery: "filipino",
    title: "The Lantern of Traditions",

    description:
      "The parol is a traditional Filipino Christmas lantern that symbolizes hope, celebration, and shared cultural experiences.",

    concept:
      "Cultural traditions contribute to our identity through shared experiences, practices, and beliefs. These traditions may differ across Filipino families and communities.",

    activityId: "parol-activity",

    reflection:
      "What tradition in your family or community is meaningful to you, and why?",

    required: true,
  },

  bayanihan: {
    id: "bayanihan",
    gallery: "filipino",
    title: "The Spirit of Bayanihan",

    description:
      "Bayanihan represents cooperation and mutual support among members of a community.",

    concept:
      "Filipino values such as bayanihan, paggalang, malasakit, and katapatan influence how people build relationships and contribute to their communities.",

    activityId: "bayanihan-activity",

    reflection:
      "Choose one Filipino value and explain how you can practice it at home, at school, or in your community.",

    required: true,
  },

  "regional-textile": {
    id: "regional-textile",
    gallery: "filipino",
    title: "Threads of Heritage",

    description:
      "Traditional Filipino textiles reflect the craftsmanship, creativity, and cultural heritage of different communities across the Philippines.",

    concept:
      "Filipino identity is shaped by diverse cultural communities, languages, traditions, and regional histories.",

    activityId: "regional-textile-activity",

    reflection:
      "Why is it important to recognize and preserve the different cultural traditions found throughout the Philippines?",

    required: true,
  },

  "bahay-kubo": {
    id: "bahay-kubo",
    gallery: "filipino",
    title: "The Bahay Kubo",

    description:
      "The bahay kubo is a traditional Filipino dwelling that demonstrates resourcefulness and adaptation to the local environment.",

    required: false,
  },

  jeepney: {
    id: "jeepney",
    gallery: "filipino",
    title: "The Filipino Jeepney",

    description:
      "The jeepney reflects Filipino creativity and resourcefulness. Its colorful designs and role in everyday transportation make it a recognizable part of Philippine culture.",

    required: false,
  },

  pathway: {
    id: "pathway",
    gallery: "meaning",
    title: "The Pathway of Purpose",

    description:
      "A pathway represents the different directions we can take in life. Each person discovers purpose through their own experiences, relationships, and aspirations.",

    concept:
      "Purpose provides direction and motivation. It can develop through meaningful relationships, personal goals, learning, creativity, and contributions to others.",

    activityId: "pathway-activity",

    reflection:
      "Why are your selected sources of purpose meaningful to you? Explain your answer in one or two sentences.",

    required: true,
  },

  star: {
    id: "star",
    gallery: "meaning",
    title: "The Guiding Star",

    description:
      "A star symbolizes guidance and direction. It reminds us that understanding our experiences and recognizing our significance can contribute to a meaningful life.",

    concept:
      "Meaning in life can be understood through three dimensions: coherence, purpose, and significance. These involve making sense of life, having direction, and feeling that one's existence matters.",

    activityId: "star-activity",

    reflection:
      "Which dimension of meaning would you like to strengthen in your life, and why?",

    required: true,
  },

  bridge: {
    id: "bridge",
    gallery: "meaning",
    title: "The Bridge of Courage",

    description:
      "A bridge represents the challenges and transitions we encounter throughout life. Crossing it symbolizes the courage to move forward despite uncertainty.",

    concept:
      "Love, courage, supportive relationships, and perseverance can help us navigate difficult experiences. Our understanding of life's meaning may change as we grow.",

    activityId: "bridge-activity",

    reflection:
      "Describe a challenge you have faced. How did courage, love, or support from others help you move forward, or how might they help you in the future?",

    required: true,
  },

  "open-door": {
    id: "open-door",
    gallery: "meaning",
    title: "The Door of Possibilities",

    description:
      "An open door represents new opportunities and the freedom to explore different directions in life. Discovering purpose is a continuous process rather than a single destination.",

    required: false,
  },

  mountain: {
    id: "mountain",
    gallery: "meaning",
    title: "The Mountain of Perseverance",

    description:
      "A mountain symbolizes challenges, courage, and perseverance. Every small step can contribute to personal growth, even when the destination feels distant.",

    required: false,
  },

  "growing-tree": {
    id: "growing-tree",
    gallery: "spiritual",
    title: "The Tree of Beliefs",

    description:
      "A growing tree represents how our beliefs and values develop through experiences, relationships, and reflection. Its roots symbolize the principles that keep us grounded.",

    required: false,
  },

  "balance-scale": {
    id: "balance-scale",
    gallery: "spiritual",
    title: "The Scale of Principles",

    description:
      "A balance scale symbolizes ethical decision-making. It reminds us to consider our principles, responsibilities, and the possible consequences of our actions.",

    required: false,
  },

  bookshelf: {
    id: "bookshelf",
    gallery: "growth",
    title: "The Bookshelf of Learning",

    description:
      "A bookshelf represents continuous learning. Every new experience, lesson, and piece of knowledge can contribute to our personal development.",

    required: false,
  },

  "achievement-wall": {
    id: "achievement-wall",
    gallery: "growth",
    title: "The Wall of Achievements",

    description:
      "An achievement wall reminds us to recognize our progress, appreciate small accomplishments, and use past experiences as motivation for future growth.",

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
