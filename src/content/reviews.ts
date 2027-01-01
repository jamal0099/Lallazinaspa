import type { Review } from "@/types/content";

/** Quoted word for word from the Google reviews shown on the old website. */
export const reviews: Review[] = [
  {
    author: "Dimple Tushar",
    text: "If you do go ask for Nawal! She is the sweetest! And she’s fantastic! I feel like I have new soft skin!",
    language: "en",
    source: "Google",
    featured: true,
    order: 1,
  },
  {
    author: "amira fekih romdhane",
    text: "حمام مغربي رائع ومساج ولا أروع ننصح بيه بشدة",
    language: "ar",
    source: "Google",
    featured: false,
    order: 2,
  },
  {
    author: "Alina Kenzhebayeva",
    text: "Very beautiful place with good moroccan bath, highly recommend",
    language: "en",
    source: "Google",
    featured: false,
    order: 3,
  },
  {
    author: "Manasik Almahal",
    text: "جربت المساج عندهم تحفةةة",
    language: "ar",
    source: "Google",
    featured: false,
    order: 4,
  },
];
