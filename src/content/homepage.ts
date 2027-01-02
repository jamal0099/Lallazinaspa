import type { Homepage } from "@/types/content";
import { images } from "./images";

export const homepage: Homepage = {
  seo: {
    title: "Lalla Zina | Ladies’ Moroccan Hammam & Spa in Abu Dhabi Corniche",
    description:
      "Ladies-only Moroccan bath, massage and facials on the Abu Dhabi Corniche. Moroccan bath from AED 99. Open daily 10 am to 10 pm. Book on WhatsApp.",
    image: images["share-lounge"],
    hideFromSearch: null,
  },
  hero: {
    heading: "Steam, black soap and time that is only yours",
    text: "Lalla Zina is a ladies-only Moroccan hammam and spa on the Abu Dhabi Corniche, open every day from 10\u00a0am to 10\u00a0pm.",
    primaryCta: "Book on WhatsApp",
    secondaryCta: { label: "See treatments and prices", href: "/pricing/" },
    image: images["hero-tea-in-the-niche"],
  },
  intro: {
    heading: "Self-care is an art form here",
    paragraphs: [
      "You come in from the Corniche to a low velvet sofa, a brass teapot and no reason to hurry. From there it is the heat of the hammam, a massage or a facial, or all three.",
      "The traditions are Moroccan and so are the therapists who keep them. The space is for women only.",
    ],
    image: images["reception-chandelier"],
  },
  hammam: {
    heading: "The Moroccan bath",
    text: "More than a cleanse. The hammam is a centuries-old ritual for body and mind, done here in rooms of cobalt tile and warm steam.",
    image: images["hammam-candlelit-cobalt"],
    category: "hammam-in-abu-dhabi",
    stepsHeading: "How the ritual goes",
    steps: [
      { title: "Steam", text: "You warm up slowly in the steam room until the skin softens." },
      { title: "Black soap", text: "Sabon beldi, made from olives, is smoothed on and left for 10 to 15 minutes." },
      { title: "Kessa", text: "A granular glove lifts away the dead skin in long, firm strokes." },
      { title: "Rinse", text: "Cold water to finish. Skin comes out clean, soft and new." },
    ],
  },
  massage: {
    heading: "Massage",
    text: "Nine massages, from a quiet quarter of an hour on the feet to ninety minutes with hot stones.",
    category: "massage-in-abu-dhabi",
  },
  facials: {
    heading: "Facials",
    text: "Best straight after the bath, while the skin is still warm.",
    category: "facial-in-abu-dhabi",
  },
  packages: {
    heading: "Packages",
    text: "A bath with everything that goes well after it, at one price.",
    coursesHeading: "Courses of massage",
    coursesText: "For results that build over several visits, book the sessions together.",
  },
  gallery: {
    heading: "Inside the spa",
    text: "These are our own rooms, photographed as you will find them.",
    images: [
      images["reception-niche"],
      images["hammam-marble-room"],
      images["hammam-scrub-tray"],
      images["hammam-cobalt-room"],
      images["massage-room"],
      images["madero-tools"],
    ],
  },
  reviews: { heading: "What guests say", linkLabel: "Read more on Google" },
  reasons: {
    heading: "Why women come back",
    image: images["kessa-glove"],
    items: [
      { title: "Moroccan therapists", text: "The bath is given by a Moroccan team, the way it is done at home." },
      { title: "Women only", text: "A ladies’ spa, so you can arrive, undress and unwind without a second thought." },
      { title: "A room that is ready", text: "Book ahead and your private room and therapist are waiting when you arrive." },
      { title: "Parking kept for you", text: "We have spaces at the building reserved for our guests." },
    ],
  },
  location: {
    heading: "Find us",
    text: "We are upstairs in Rotana Mall, near the Corniche.",
  },
  booking: {
    heading: "When would you like to come?",
    text: "Choose what you have in mind and we will reply on WhatsApp with a time.",
  },
};
