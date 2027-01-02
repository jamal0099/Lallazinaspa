import type { Category } from "@/types/content";
import { homepage } from "./homepage";
import { images } from "./images";

export const categories: Category[] = [
  {
    slug: "hammam-in-abu-dhabi",
    name: "Moroccan bath",
    heading: "The Moroccan bath",
    intro:
      "A traditional hammam for women on the Abu Dhabi Corniche: warm steam, black soap and a full scrub with the kessa glove. Many of our guests make it a weekly routine.",
    image: images["hammam-candlelit-cobalt"],
    stepsHeading: homepage.hammam.stepsHeading,
    steps: homepage.hammam.steps,
    showScrubs: true,
    order: 1,
    seo: {
      title: "Moroccan Bath & Hammam in Abu Dhabi for Ladies | Lalla Zina",
      description:
        "Traditional Moroccan bath for women in Corniche, Abu Dhabi, from AED 99. Classic, Royal Sidr, Royal and bridal hammam. Open daily 10 am to 10 pm.",
      image: null,
      hideFromSearch: null,
    },
  },
  {
    slug: "massage-in-abu-dhabi",
    name: "Massage",
    heading: "Massage",
    intro:
      "Nine massages for women, given by therapists who will ask what you need before they begin. Come for an hour of quiet, for tight muscles, or for a course of sessions.",
    image: images["massage-relaxing"],
    stepsHeading: null,
    steps: [],
    showScrubs: false,
    order: 2,
    seo: {
      title: "Massage in Abu Dhabi for Ladies | Lalla Zina Spa, Corniche",
      description:
        "Relaxing, deep tissue, hot stone, lymphatic, madero, Thai and reflexology massage for women in Corniche, Abu Dhabi. One hour from AED 129.",
      image: null,
      hideFromSearch: null,
    },
  },
  {
    slug: "facial-in-abu-dhabi",
    name: "Facials",
    heading: "Facials",
    intro:
      "A facial to cleanse deeply, bring moisture back and leave the skin bright. Choose our basic facial or the French botanical line from Docteur Renaud.",
    image: images["facial-gloves"],
    stepsHeading: null,
    steps: [],
    showScrubs: false,
    order: 3,
    seo: {
      title: "Facial in Abu Dhabi for Ladies | Lalla Zina Spa, Corniche",
      description:
        "Basic and Dr Renaud facials for women at Lalla Zina in Corniche, Abu Dhabi. Cleansing, exfoliation, mask and moisture, from AED 139.",
      image: null,
      hideFromSearch: null,
    },
  },
];
