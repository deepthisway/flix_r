export type Photo = {
  src: string;
  story: string;
};

export type Memory = {
  id: string;
  title: string;
  description: string;
  videoSrc?: string;
  photos: Photo[];
};

export type Place = {
  id: string;
  label: string;
  emoji: string;
  color: string;
  heroPhoto: string;
  memories: Memory[];
};

export const places: Place[] = [
  {
    id: "kasauli",
    label: "Kasauli",
    emoji: "🏔️",
    color: "#e11d48", // Rose-600 romantic accent
    heroPhoto: "/media/kasauli/hero.jpg",
    memories: [
      {
        id: "kasauli-1",
        title: "The Morning Walk",
        description:
          "That walk we took early morning, just the two of us and the mist.",
        videoSrc: "/media/kasauli/morning-walk.mp4",
        photos: [
          {
            src: "/media/kasauli/morning-1.jpg",
            story:
              "You were half asleep but still insisted on coming. That sleepy smile of yours in the cold air — I will never forget it.",
          },
          {
            src: "/media/kasauli/morning-2.jpg",
            story:
              "The mist was so thick we could barely see ahead. But with you beside me, I never needed to see far.",
          },
          {
            src: "/media/kasauli/morning-3.jpg",
            story:
              "You stopped here and just breathed it all in. I stopped and just looked at you.",
          },
        ],
      },
      {
        id: "kasauli-2",
        title: "The Café Stop",
        description: "Warm cups, cold hands, and the best conversations.",
        videoSrc: "/media/kasauli/cafe.mp4",
        photos: [
          {
            src: "/media/kasauli/cafe-1.jpg",
            story:
              "You wrapped both hands around the mug and closed your eyes. Pure happiness on your face.",
          },
          {
            src: "/media/kasauli/cafe-2.jpg",
            story:
              "We talked for two hours and it felt like five minutes. It always does with you.",
          },
        ],
      },
    ],
  },
  {
    id: "dehradun",
    label: "Dehradun",
    emoji: "🏡",
    color: "#8b5cf6", // Violet-500 romantic accent
    heroPhoto: "/media/dehradun/hero.jpg",
    memories: [
      {
        id: "dehradun-1",
        title: "Our Spot",
        description: "That one place only we know about in this whole city.",
        videoSrc: "/media/dehradun/our-spot.mp4",
        photos: [
          {
            src: "/media/dehradun/spot-1.jpg",
            story: "We found this place by accident and made it ours forever.",
          },
          {
            src: "/media/dehradun/spot-2.jpg",
            story:
              "Every time I pass by here alone, I smile. Because it is ours.",
          },
        ],
      },
      {
        id: "dehradun-2",
        title: "Robber's Cave",
        description: "The cold water, the stones, the screaming.",
        videoSrc: "/media/dehradun/robbers-cave.mp4",
        photos: [
          {
            src: "/media/dehradun/cave-1.jpg",
            story:
              "You screamed when the cold water hit your feet and then laughed immediately after. Classic you.",
          },
          {
            src: "/media/dehradun/cave-2.jpg",
            story: "This moment. Just this.",
          },
        ],
      },
    ],
  },
  {
    id: "delhi",
    label: "Delhi",
    emoji: "🌆",
    color: "#f59e0b", // Amber-500 warm romantic accent
    heroPhoto: "/media/delhi/hero.jpg",
    memories: [
      {
        id: "delhi-1",
        title: "The Metro Rides",
        description: "Crowded trains but somehow it was just us.",
        videoSrc: "/media/delhi/metro.mp4",
        photos: [
          {
            src: "/media/delhi/metro-1.jpg",
            story: "Hundreds of people around us and all I could see was you.",
          },
          {
            src: "/media/delhi/metro-2.jpg",
            story:
              "You leaned on my shoulder and I wished the ride would never end.",
          },
        ],
      },
    ],
  },
  {
    id: "mix",
    label: "Just Us",
    emoji: "❤️",
    color: "#ec4899", // Pink-500 deep love accent
    heroPhoto: "/media/mix/hero.jpg",
    memories: [
      {
        id: "mix-1",
        title: "Random Days",
        description: "No plan, no destination. Just us figuring it out.",
        videoSrc: "/media/mix/random.mp4",
        photos: [
          {
            src: "/media/mix/random-1.jpg",
            story: "No plan. No destination. Just us and the road.",
          },
          {
            src: "/media/mix/random-2.jpg",
            story:
              "These are the days I love the most. When it is just us, being us.",
          },
        ],
      },
    ],
  },
];

// Automated elegant slideshow array combining all your local hero backdrops
export const billboardSlideshow = places.map((place) => place.heroPhoto);
