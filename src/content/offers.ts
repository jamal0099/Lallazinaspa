import type { Offer } from "@/types/content";
import { images } from "./images";

/** The offers running on the old site. None of them gave an end date. */
export const offers: Offer[] = [
  {
    slug: "bath-and-massage-offer",
    title: "Moroccan bath and a one-hour massage",
    text: "A deep-cleansing hammam followed by an hour of relaxing massage. Booked separately they cost AED 228.",
    price: 189,
    priceBefore: 228,
    image: images["hero-tea-in-the-niche"],
    startsOn: null,
    endsOn: null,
    order: 1,
  },
  {
    slug: "fifteen-lymphatic-sessions",
    title: "Fifteen lymphatic drainage sessions",
    text: "Thirty minutes each, with a specialist therapist. Terms and conditions apply, so ask us when you book.",
    price: 995,
    priceBefore: null,
    image: images["lymphatic-therapist"],
    startsOn: null,
    endsOn: null,
    order: 2,
  },
  {
    slug: "lymphatic-and-madero-combo",
    title: "Lymphatic and madero together",
    text: "Fifteen sessions of thirty minutes that combine both massages, with a surprise gift from us. Terms and conditions apply.",
    price: 1200,
    priceBefore: null,
    image: images["madero-tools"],
    startsOn: null,
    endsOn: null,
    order: 3,
  },
];
