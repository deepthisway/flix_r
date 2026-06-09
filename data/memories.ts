export interface Photo {
  src: string;
  story: string;
}

export interface Memory {
  id: string;
  title: string;
  photos: Photo[];
  videoSrc?: string; 
}

export interface Place {
  id: string;
  label: string;
  emoji: string;
  heroPhoto: string;
  color: string;
  memories: Memory[];
}

// ─── BILLBOARD SLIDESHOW BACKGROUND ───────────────────────────
export const billboardSlideshow: string[] = [
  "/images/slideshow1.jpg",
  "/images/slideshow2.jpg",
  "/images/slideshow3.jpg",
];

// ─── PLACES / VAULTS DYNAMIC DATA ──────────────────────────────
export const places: Place[] = [
  {
    id: "kasauli",
    label: "Kasauli",
    emoji: "🌲",
    heroPhoto: "/images/kasauli-hero.jpg",
    color: "#059669",
    memories: [
      {
        id: "kasauli-p1",
        title: "Placeholder Photo 1",
        photos: [
          { src: "/images/kasauli/p1.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "kasauli-p2",
        title: "Placeholder Photo 2",
        photos: [
          { src: "/images/kasauli/p2.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "kasauli-p3",
        title: "Placeholder Photo 3",
        photos: [
          { src: "/images/kasauli/p3.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "kasauli-p4",
        title: "Placeholder Photo 4",
        photos: [
          { src: "/images/kasauli/p4.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "kasauli-p5",
        title: "Placeholder Photo 5",
        photos: [
          { src: "/images/kasauli/p5.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "kasauli-p6",
        title: "Placeholder Photo 6",
        photos: [
          { src: "/images/kasauli/p6.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "kasauli-p7",
        title: "Placeholder Photo 7",
        photos: [
          { src: "/images/kasauli/p7.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "kasauli-p8",
        title: "Placeholder Photo 8",
        photos: [
          { src: "/images/kasauli/p8.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "kasauli-p9",
        title: "Placeholder Photo 9",
        photos: [
          { src: "/images/kasauli/p9.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "kasauli-p10",
        title: "Placeholder Photo 10",
        photos: [
          { src: "/images/kasauli/p10.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "kasauli-v1",
        title: "Placeholder Video 1",
        photos: [],
        videoSrc: "/videos/kasauli/v1.mp4",
      },
      {
        id: "kasauli-v2",
        title: "Placeholder Video 2",
        photos: [],
        videoSrc: "/videos/kasauli/v2.mp4",
      },
      {
        id: "kasauli-v3",
        title: "Placeholder Video 3",
        photos: [],
        videoSrc: "/videos/kasauli/v3.mp4",
      },
      {
        id: "kasauli-v4",
        title: "Placeholder Video 4",
        photos: [],
        videoSrc: "/videos/kasauli/v4.mp4",
      },
      {
        id: "kasauli-v5",
        title: "Placeholder Video 5",
        photos: [],
        videoSrc: "/videos/kasauli/v5.mp4",
      },
    ],
  },
  {
    id: "pune",
    label: "Pune",
    emoji: "⛰️",
    heroPhoto: "/images/pune-hero.jpg",
    color: "#3b82f6", // Blue accent
    memories: [
      {
        id: "pune-p1",
        title: "Placeholder Photo 1",
        photos: [
          { src: "/images/pune/p1.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "pune-p2",
        title: "Placeholder Photo 2",
        photos: [
          { src: "/images/pune/p2.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "pune-p3",
        title: "Placeholder Photo 3",
        photos: [
          { src: "/images/pune/p3.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "pune-p4",
        title: "Placeholder Photo 4",
        photos: [
          { src: "/images/pune/p4.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "pune-p5",
        title: "Placeholder Photo 5",
        photos: [
          { src: "/images/pune/p5.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "pune-p6",
        title: "Placeholder Photo 6",
        photos: [
          { src: "/images/pune/p6.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "pune-p7",
        title: "Placeholder Photo 7",
        photos: [
          { src: "/images/pune/p7.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "pune-p8",
        title: "Placeholder Photo 8",
        photos: [
          { src: "/images/pune/p8.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "pune-p9",
        title: "Placeholder Photo 9",
        photos: [
          { src: "/images/pune/p9.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "pune-p10",
        title: "Placeholder Photo 10",
        photos: [
          { src: "/images/pune/p10.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "pune-v1",
        title: "Placeholder Video 1",
        photos: [],
        videoSrc: "/videos/pune/v1.mp4",
      },
      {
        id: "pune-v2",
        title: "Placeholder Video 2",
        photos: [],
        videoSrc: "/videos/pune/v2.mp4",
      },
      {
        id: "pune-v3",
        title: "Placeholder Video 3",
        photos: [],
        videoSrc: "/videos/pune/v3.mp4",
      },
      {
        id: "pune-v4",
        title: "Placeholder Video 4",
        photos: [],
        videoSrc: "/videos/pune/v4.mp4",
      },
      {
        id: "pune-v5",
        title: "Placeholder Video 5",
        photos: [],
        videoSrc: "/videos/pune/v5.mp4",
      },
    ],
  },
  {
    id: "dehradun",
    label: "Dehradun",
    emoji: "🏡",
    heroPhoto: "/images/dehradun-hero.jpg",
    color: "#8b5cf6", // Purple accent
    memories: [
      {
        id: "dehradun-p1",
        title: "Placeholder Photo 1",
        photos: [
          { src: "/images/dehradun/p1.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "dehradun-p2",
        title: "Placeholder Photo 2",
        photos: [
          { src: "/images/dehradun/p2.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "dehradun-p3",
        title: "Placeholder Photo 3",
        photos: [
          { src: "/images/dehradun/p3.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "dehradun-p4",
        title: "Placeholder Photo 4",
        photos: [
          { src: "/images/dehradun/p4.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "dehradun-p5",
        title: "Placeholder Photo 5",
        photos: [
          { src: "/images/dehradun/p5.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "dehradun-p6",
        title: "Placeholder Photo 6",
        photos: [
          { src: "/images/dehradun/p6.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "dehradun-p7",
        title: "Placeholder Photo 7",
        photos: [
          { src: "/images/dehradun/p7.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "dehradun-p8",
        title: "Placeholder Photo 8",
        photos: [
          { src: "/images/dehradun/p8.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "dehradun-p9",
        title: "Placeholder Photo 9",
        photos: [
          { src: "/images/dehradun/p9.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "dehradun-p10",
        title: "Placeholder Photo 10",
        photos: [
          { src: "/images/dehradun/p10.jpg", story: "Story detail goes here." },
        ],
      },
      {
        id: "dehradun-v1",
        title: "Placeholder Video 1",
        photos: [],
        videoSrc: "/videos/dehradun/v1.mp4",
      },
      {
        id: "dehradun-v2",
        title: "Placeholder Video 2",
        photos: [],
        videoSrc: "/videos/dehradun/v2.mp4",
      },
      {
        id: "dehradun-v3",
        title: "Placeholder Video 3",
        photos: [],
        videoSrc: "/videos/dehradun/v3.mp4",
      },
      {
        id: "dehradun-v4",
        title: "Placeholder Video 4",
        photos: [],
        videoSrc: "/videos/dehradun/v4.mp4",
      },
      {
        id: "dehradun-v5",
        title: "Placeholder Video 5",
        photos: [],
        videoSrc: "/videos/dehradun/v5.mp4",
      },
    ],
  },
  {
    id: "miscellaneous",
    label: "Little Moments",
    emoji: "✨", // Swapped to a magical spark emoji
    heroPhoto: "/images/misc-hero.jpg", // Renamed your hero file placeholder
    color: "#f43f5e", // A soft rose/pink accent color instead of strict red
    memories: [
      // ─── 10 PHOTO CAPSULES ───
      {
        id: "misc-p1",
        title: "Late Night Drive Conversations",
        photos: [
          {
            src: "/images/misc/p1.jpg",
            story:
              "Driving around late at night, the streets were completely empty and it felt like the whole world was just you and me singing along to our playlist.",
          },
        ],
      },
      {
        id: "misc-p2",
        title: "That Cozy Cafe Corner",
        photos: [
          {
            src: "/images/misc/p2.jpg",
            story:
              "The day it rained endlessly. We sat huddled in that tiny corner table for hours just talking about everything and nothing.",
          },
        ],
      },
      {
        id: "misc-p3",
        title: "Sunset Chasing",
        photos: [
          {
            src: "/images/misc/p3.jpg",
            story:
              "Watching the sun slide behind the horizon while trying to take the perfect aesthetic silhouette photo of you.",
          },
        ],
      },
      {
        id: "misc-p4",
        title: "Street Food Adventures",
        photos: [
          {
            src: "/images/misc/p4.jpg",
            story:
              "Your face when you bit into that overly spicy street food. Absolutely priceless.",
          },
        ],
      },
      {
        id: "misc-p5",
        title: "Winter Morning Walks",
        photos: [
          {
            src: "/images/misc/p5.jpg",
            story:
              "Wrapped up in layers, drinking piping hot sweet tea out of clay cups to stay warm.",
          },
        ],
      },
      {
        id: "misc-p6",
        title: "Bittersweet Goodbyes",
        photos: [
          {
            src: "/images/misc/p6.jpg",
            story:
              "The heavy hugs right before saying goodbye, already counting down the days until we see each other again.",
          },
        ],
      },
      {
        id: "misc-p7",
        title: "Stray Cat Friend",
        photos: [
          {
            src: "/images/misc/p7.jpg",
            story:
              "The little kitten that decided to sleep on your lap for an hour, and you refused to move a muscle so you wouldn't wake it up.",
          },
        ],
      },
      {
        id: "misc-p8",
        title: "Late Night Ice Cream Run",
        photos: [
          {
            src: "/images/misc/p8.jpg",
            story:
              "A classic 1 AM run for ice cream bars that started melting down our hands before we could finish them.",
          },
        ],
      },
      {
        id: "misc-p9",
        title: "The Surprise Flower Bunch",
        photos: [
          {
            src: "/images/misc/p9.jpg",
            story:
              "Your smile when I handed you those yellow roses out of nowhere. It completely lit up the room.",
          },
        ],
      },
      {
        id: "misc-p10",
        title: "Tired Eyes, Happy Hearts",
        photos: [
          {
            src: "/images/misc/p10.jpg",
            story:
              "Sitting on a bench at the end of an incredibly long day, absolutely exhausted but completely at peace.",
          },
        ],
      },

      // ─── 5 VIDEO CAPSULES ───
      {
        id: "misc-v1",
        title: "You Laughing at My Terrible Joke",
        photos: [],
        videoSrc: "/videos/misc/v1.mp4",
      },
      {
        id: "misc-v2",
        title: "The Wind in Our Hair",
        photos: [],
        videoSrc: "/videos/misc/v2.mp4",
      },
      {
        id: "misc-v3",
        title: "Commute Timelapse",
        photos: [],
        videoSrc: "/videos/misc/v3.mp4",
      },
      {
        id: "misc-v4",
        title: "Rain Puddles Rippling",
        photos: [],
        videoSrc: "/videos/misc/v4.mp4",
      },
      {
        id: "misc-v5",
        title: "The Candlelit Dessert Moment",
        photos: [],
        videoSrc: "/videos/misc/v5.mp4",
      },
    ],
  },
];