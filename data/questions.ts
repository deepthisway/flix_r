export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  rewardMessage: string;
}

export interface QuizSection {
  title: string;
  subtitle: string;
  questions: QuizQuestion[];
}

export const quizSections: QuizSection[] = [
  {
    title: "Season 1: How It All Began",
    subtitle: "Testing your memory on our earliest sparks.",
    questions: [
      {
        id: 1,
        question: "Where did we have our very first official date?",
        options: [
          "The cozy little coffee shop downtown",
          "That Italian place where you spilled sauce",
          "The park bench under the giant oak tree",
          "Netflix and takeout on the couch",
        ],
        correctAnswer: 0,
        rewardMessage:
          "Correct! I was so nervous my hands were shaking, but you looked absolutely stunning. ❤️",
      },
      {
        id: 2,
        question: "What was the very first movie we watched together?",
        options: [
          "A terrifying horror movie",
          "A classic rom-com",
          "An action blockbuster",
          "We just scrolled for 2 hours",
        ],
        correctAnswer: 3,
        rewardMessage:
          "Hahaha yes! We spent more time picking a movie than actually watching one. Classic us.",
      },
      {
        id: 3,
        question: "Who said 'I love you' first?",
        options: [
          "Me, completely unprompted",
          "You, by accident",
          "Both at the exact same time",
          "Our dog/cat did",
        ],
        correctAnswer: 0,
        rewardMessage:
          "Yep, I couldn't keep it in anymore. Best risk I ever took.",
      },
      {
        id: 4,
        question:
          "What outfit was I wearing when I realized I was deeply in love with you?",
        options: [
          "That oversized hoodie",
          "The fancy dinner dress",
          "Your favorite comfy sweatpants",
          "My mind is a blank, sorry!",
        ],
        correctAnswer: 2,
        rewardMessage:
          "You look beautiful all dressed up, but you in your comfort zone is my favorite view. 🥰",
      },
    ],
  },
  {
    title: "Season 2: The Inside Jokes & Adventures",
    subtitle: "The chaotic, beautiful middle chapters of our story.",
    questions: [
      {
        id: 5,
        question:
          "What is my absolute favorite thing about you? (Trick question!)",
        options: [
          "Your beautiful smile",
          "How fiercely passionate you are",
          "The adorable laugh you try to hide",
          "All of the above, obviously!",
        ],
        correctAnswer: 3,
        rewardMessage:
          "Spot on! There is literally no choosing. You are perfect in every single way.",
      },
      {
        id: 6,
        question: "Which of these is our ultimate comfort food order?",
        options: [
          "Late night burgers & fries",
          "Spicy sushi rolls",
          "Extra cheese pizza",
          "Massive bowls of ramen",
        ],
        correctAnswer: 2,
        rewardMessage: "Pizza night with you solves literally any bad day. 🍕",
      },
      {
        id: 7,
        question: "What is our most frequent, ongoing silly argument about?",
        options: [
          "Who takes up more of the bed",
          "What temperature the AC should be",
          "Whose turn it is to cook",
          "Who loves the other more",
        ],
        correctAnswer: 1,
        rewardMessage:
          "Freezing cold vs. desert heat. The eternal battle continues! ❄️🔥",
      },
      {
        id: 8,
        question:
          "If we were stranded on a deserted island, what's the one thing I'd make sure we have?",
        options: [
          "A map and a compass",
          "An endless supply of your favorite snacks",
          "A massive blanket for stargazing",
          "A Wi-Fi router (admit it)",
        ],
        correctAnswer: 1,
        rewardMessage:
          "Bingo! Happy girlfriend, happy island life. Priorities! 🍫",
      },
    ],
  },
  {
    title: "Season 3: To Infinity & Beyond",
    subtitle: "The final stretch. Let's look at what's next.",
    questions: [
      {
        id: 9,
        question: "Where is our absolute dream vacation spot to visit next?",
        options: [
          "Overwater bungalows in Bora Bora",
          "A cozy cabin in the Swiss Alps",
          "Exploring the streets of Tokyo",
          "A road trip with no destination",
        ],
        correctAnswer: 2,
        rewardMessage:
          "Tokyo it is! Can't wait to get lost in a completely different world with you. ✈️",
      },
      {
        id: 10,
        question:
          "How many cats/dogs do we realistically want in our future home?",
        options: [
          "Zero, too much fur",
          "Just one spoiled companion",
          "Two, so they have a friend",
          "A literal zoo. Open the floodgates.",
        ],
        correctAnswer: 2,
        rewardMessage:
          "Two is the perfect sweet spot for maximum chaos and maximum cuddles.",
      },
      {
        id: 11,
        question:
          "What is a hobby we keep saying we are going to start together?",
        options: [
          "Taking pottery classes",
          "Going to the gym consistently",
          "Learning a new language",
          "Cooking masterclasses",
        ],
        correctAnswer: 0,
        rewardMessage:
          "Ghost style pottery session incoming. Prepare to get messy! 🏺",
      },
      {
        id: 12,
        question:
          "Finish the sentence: 'No matter where we go or what we do...'",
        options: [
          "We are always going to be late",
          "As long as I'm with you, I am home",
          "We will probably complain about the crowds",
          "I'll always steal your fries",
        ],
        correctAnswer: 1,
        rewardMessage:
          "You are my home, always. Happy Birthday, my favorite person in the whole wide universe. 💖",
      },
    ],
  },
];
