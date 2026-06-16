/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Import the generated premium illustrations
import coupleIllustration from "./assets/images/couple_illustration_1781593816554.jpg";
import starryNight from "./assets/images/gallery_starry_night_1781593837520.jpg";
import cherryBlossoms from "./assets/images/gallery_cherry_blossoms_1781593854252.jpg";
import cozyCabin from "./assets/images/gallery_cozy_cabin_1781593872651.jpg";

import { TimelineEvent, LoveReason, GalleryPhoto, FutureDream } from "./types";

export const IMAGES = {
  coupleIllustration,
  starryNight,
  cherryBlossoms,
  cozyCabin,
};

// Start dating / fallen in love date for the Together Counter
// Update this date to reflect the exact date they fell in love!
export const LOVE_START_DATE = "2023-01-01T00:00:00"; 

export const timelineEvents: TimelineEvent[] = [
  {
    id: "eb1",
    date: "04 August 2000",
    title: "Afiii Was Born ❤️",
    description: "The stars shone brighter on this day as a beautiful soul came into the world, bringing immense light, happiness, and grace. The start of an incredible destiny of love.",
    icon: "Gift",
    glowingColor: "rgba(244, 63, 94, 0.4)", // Rose
  },
  {
    id: "eb2",
    date: "2023",
    title: "Habib Fell In Love With Afiii ❤️",
    description: "The moment Habib's heart found its eternal home. A beautiful love story planned and written by Allah, filled with unconditional warmth, deep respect, and immediate connection.",
    icon: "HeartHandshake",
    glowingColor: "rgba(168, 85, 247, 0.4)", // Purple
  },
  {
    id: "eb3",
    date: "The Present",
    title: "Walking Hand in Hand",
    description: "Every conversation, every smile, and every beautiful silent moment further cements our bond. Empowering each other under Allah's guidance with infinite dreams of a happy life.",
    icon: "Compass",
    glowingColor: "rgba(139, 92, 246, 0.4)", // Violet
  },
  {
    id: "eb4",
    date: "Our Eternal Future",
    title: "Forever and Always Together",
    description: "An unbreakable promise to stand beside each other through every high and low, keeping our hearts warm with affection and growing old gracefully.",
    icon: "Infinity",
    glowingColor: "rgba(236, 72, 153, 0.4)", // Pink
  },
];

export const loveReasons: LoveReason[] = [
  {
    id: "r1",
    text: "Your smile makes my world brighter and chases away all my worries.",
    illustration: "✨",
  },
  {
    id: "r2",
    text: "You are my peace, my absolute comfort, and my happiness in this busy world.",
    illustration: "🍃",
  },
  {
    id: "r3",
    text: "Thank you for always being by my side, supporting me, and understanding me.",
    illustration: "🤝",
  },
  {
    id: "r4",
    text: "I am immensely grateful to have you in my life, a pure blessing from Allah.",
    illustration: "🤲",
  },
  {
    id: "r5",
    text: "Forever and always, in this life and Jannah, it will be only you, my Afiii.",
    illustration: "💍",
  },
];

/**
 * DEVELOPER INSTRUCTIONS FOR PHOTO GALLERY:
 * To add your own beautiful personal photos:
 * 1. Put your pictures in the '/public/' folder or '/src/assets/images/' folder.
 * 2. Import them at the top of this file:
 *    import myPic from "./assets/images/my-pic.jpg"; (or use a direct URL path like "/my-pic.jpg" or a secure web link).
 * 3. Replace the placeholder urls below with your imported variables or your picture's web links.
 * 4. Add captions and matching dates to make the memories extra romantic!
 */
export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "photo1",
    url: coupleIllustration,
    caption: "The beautiful couple - Habib & Afiii ❤️",
    date: "Our Ghibli Fairytale",
    category: "Us",
  },
  {
    id: "photo2",
    url: starryNight,
    caption: "Stargazing and dreaming of our forever hereafter ✨",
    date: "Starry Night",
    category: "Dreams",
  },
  {
    id: "photo3",
    url: cherryBlossoms,
    caption: "A peaceful picnic under soft fluttering sakura blossoms 🌸",
    date: "Spring Together",
    category: "Moments",
  },
  {
    id: "photo4",
    url: cozyCabin,
    caption: "Warm tea, rain on the cabin window, and cozy comfort of us 🍵",
    date: "Cozy Afternoons",
    category: "Cozy",
  },
];

export const futureDreams: FutureDream[] = [
  {
    id: "fd1",
    title: "Travel the World Together",
    description: "Exploring magical paths, walking along sandy beaches, watching sunsets in new countries, and seeing the wonders of Allah's creation hand-in-hand.",
    icon: "Map",
    color: "from-pink-500/20 to-lavender-500/20 text-pink-400",
  },
  {
    id: "fd2",
    title: "Build a Happy Family",
    description: "Creating a cozy, peaceful home saturated with laughter, care, constant prayers, delicious food, and deep mutual respect.",
    icon: "Home",
    color: "from-purple-500/20 to-rose-500/20 text-purple-400",
  },
  {
    id: "fd3",
    title: "Grow Old Together",
    description: "Sharing rocking chairs on the porch with wrinkled hands, reminiscing ours, kissing your forehead when our hairs go silver.",
    icon: "Sparkles",
    color: "from-amber-500/20 to-pink-500/20 text-amber-400",
  },
  {
    id: "fd4",
    title: "Create Countless Memories",
    description: "Writing infinite small and big milestones, cooking together, reading stories, and loving each other slightly more each day.",
    icon: "Camera",
    color: "from-teal-500/20 to-purple-500/20 text-teal-400",
  },
];

export const specialQuote = "Every love story is beautiful, but ours is my favorite. ❤️";
