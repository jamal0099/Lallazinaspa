import type { Homepage } from "@/types/content";

const heroImage = {
  src: "/images/hero-tea-in-the-niche.webp",
  alt: "Two guests in white robes laughing over mint tea beneath the arched niche in the Lalla Zina lounge",
  width: 1080,
  height: 1920,
};

export const homepage: Homepage = {
  seo: {
    title: "Lalla Zina | Ladies’ Moroccan Hammam & Spa in Abu Dhabi Corniche",
    description:
      "Ladies-only Moroccan bath, massage and facials on the Abu Dhabi Corniche. Moroccan bath from AED 99. Open daily 10 am to 10 pm. Book on WhatsApp.",
    image: heroImage,
  },
  hero: {
    heading: "Steam, black soap and time that is only yours",
    text: "Lalla Zina is a ladies-only Moroccan hammam and spa on the Abu Dhabi Corniche, open every day from 10\u00a0am to 10\u00a0pm.",
    primaryCta: "Book on WhatsApp",
    secondaryCta: { label: "See treatments and prices", href: "#moroccan-bath" },
    image: heroImage,
  },
  intro: {
    heading: "Self-care is an art form here",
    paragraphs: [
      "You come in from the Corniche to a low velvet sofa, a brass teapot and no reason to hurry. From there it is the heat of the hammam, a massage or a facial, or all three.",
      "The traditions are Moroccan and so are the therapists who keep them. The space is for women only.",
    ],
    image: {
      src: "/images/reception-chandelier.webp",
      alt: "Lalla Zina reception with a crystal chandelier, velvet sofa, brass tea set and the khamsa logo on the wall",
      width: 1400,
      height: 1867,
    },
  },
  hammam: {
    heading: "The Moroccan bath",
    text: "More than a cleanse. The hammam is a centuries-old ritual for body and mind, done here in rooms of cobalt tile and warm steam.",
    image: {
      src: "/images/hammam-candlelit-cobalt.webp",
      alt: "Cobalt-tiled hammam with a saffron marble ledge, brass bowls and a line of candles",
      width: 1163,
      height: 2030,
    },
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
  },
  facials: {
    heading: "Facials",
    text: "Best straight after the bath, while the skin is still warm.",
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
      { src: "/images/reception-niche.webp", alt: "Lounge with an arched bronze niche, three brass mirrors and jewel-coloured cushions", width: 1400, height: 1853 },
      { src: "/images/hammam-marble-room.webp", alt: "Marble hammam table set with engraved silver pails and candles", width: 2000, height: 950 },
      { src: "/images/hammam-scrub-tray.webp", alt: "Brass tray of scrubs and clays in engraved pots, surrounded by candles and dried roses", width: 1200, height: 1600 },
      { src: "/images/hammam-cobalt-room.webp", alt: "Steam rising in the cobalt and saffron hammam", width: 871, height: 471 },
      { src: "/images/massage-room.webp", alt: "Massage room with a swan-folded towel on the bed and bottles of oil", width: 800, height: 905 },
      { src: "/images/madero-tools.webp", alt: "Wooden madero tools beside a bowl of dried petals and candles", width: 1920, height: 920 },
    ],
  },
  reviews: { heading: "What guests say", linkLabel: "Read more on Google" },
  reasons: {
    heading: "Why women come back",
    image: {
      src: "/images/kessa-glove.webp",
      alt: "Therapist scrubbing a guest’s arm with a black kessa glove beside the cobalt tiles",
      width: 1080,
      height: 1362,
    },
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
