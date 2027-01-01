import type { Course, SpaPackage, Treatment } from "@/types/content";
import { images } from "./images";
import { rich } from "./rich-text";

const bath = { slug: "hammam-in-abu-dhabi", name: "Moroccan bath" };
const massage = { slug: "massage-in-abu-dhabi", name: "Massage" };
const facial = { slug: "facial-in-abu-dhabi", name: "Facials" };

const seo = (title: string, description: string) => ({
  title,
  description,
  image: null,
  hideFromSearch: null,
});

export const treatments: Treatment[] = [
  {
    slug: "moroccan-bath",
    name: "Moroccan bath",
    category: bath,
    summary:
      "Steam, black soap and a full-body scrub with the kessa glove. The weekly ritual.",
    body: rich(
      "The Moroccan bath is a deep clean for the whole body. It begins in a warm, humid room, where the steam opens the pores and softens the skin.",
      "Your therapist then smooths on sabon beldi, the black soap made from olive oil and macerated olives. It rests for 10 to 15 minutes before the kessa glove lifts the dead skin away.",
      "A cool rinse closes the ritual. You leave clean, soft and renewed.",
      "## How long it takes",
      "Usually 45 minutes to an hour. Extra scrubs or hair treatments add a little more.",
      "## Make it your own",
      "Add a clay or scrub to the bath: ghassoul, sidr, nila, oud or coffee. Ask your therapist which one suits your skin.",
    ),
    options: [{ minutes: null, price: 99 }],
    image: images["kessa-glove"],
    gallery: [images["hammam-cobalt-room"], images["hammam-scrub-tray"]],
    featured: true,
    order: 1,
    seo: seo(
      "Traditional Moroccan Bath, AED 99 | Lalla Zina, Abu Dhabi",
      "Steam, black soap and a kessa glove scrub, 45 minutes to an hour, for women only. AED 99 at Lalla Zina in Corniche, Abu Dhabi.",
    ),
  },
  {
    slug: "royal-sidr-hammam",
    name: "Royal Sidr hammam",
    category: bath,
    summary: "A bath built around ground sidr leaf, worked through hair and skin.",
    body: rich(
      "Not just a sidr bath: ninety minutes of a royal Moroccan ritual for hair and skin.",
      "Sidr is the finely ground leaf of the jujube tree. It has been used for generations as a natural shampoo and body mask, because it cleans gently and leaves the hair feeling full and glossy.",
      "The paste is worked through your hair from the roots and smoothed over the body in the warmth of the hammam, then rinsed away.",
    ),
    options: [{ minutes: 90, price: 250 }],
    image: images["scrub-sidr"],
    gallery: [],
    featured: true,
    order: 2,
    seo: seo(
      "Royal Sidr Hammam, 90 Minutes | Lalla Zina, Abu Dhabi",
      "A 90-minute Moroccan bath with natural sidr leaf for hair and skin. AED 250 at Lalla Zina ladies’ spa in Corniche, Abu Dhabi.",
    ),
  },
  {
    slug: "royal-hammam",
    name: "Royal hammam",
    category: bath,
    summary:
      "Four premium body scrubs, rose water and hair cream. The loofah is yours to keep.",
    body: rich(
      "Our most generous bath, for the day you want to be looked after from head to toe.",
      "## What is included",
      "- A special hammam with four premium body scrubs",
      "- Rose water",
      "- Hair cream",
      "- A complimentary loofah to take home",
      "Allow more time than for a classic bath. Nobody will hurry you.",
    ),
    options: [{ minutes: null, price: 499 }],
    image: images["hammam-scrub-tray"],
    gallery: [images["hammam-marble-room"], images["hammam-black-room"]],
    featured: true,
    order: 3,
    seo: seo(
      "Royal Hammam Package, AED 499 | Lalla Zina, Abu Dhabi",
      "A luxury Moroccan bath for women with four premium scrubs, rose water and hair cream. AED 499 at Lalla Zina in Corniche, Abu Dhabi.",
    ),
  },
  {
    slug: "wedding-at-lalla-zina",
    name: "Bridal hammam",
    category: bath,
    summary:
      "Candles, incense, Moroccan sweets and a welcome board with the bride’s name, for her and her guests.",
    body: rich(
      "The traditional Moroccan bridal bath, turned into a celebration of your own.",
      "## A welcome for the bride",
      "- A personal welcome board with the bride’s name",
      "- Candlelight and incense in every room",
      "- A table of Moroccan sweets, dates and refreshments",
      "## Share it with the women you love",
      "A wedding hammam is as much about company as it is about rest. Bring your mother, sisters and friends, and have the blue-tiled hammam and steam rooms to enjoy together, with music to match the mood.",
      "## Plan your day",
      "Tell us your date, how many guests you expect and what you have in mind. We will suggest a plan and a price.",
    ),
    options: [{ minutes: null, price: null }],
    image: images["bridal-hammam"],
    gallery: [images["bridal-setup"], images["hammam-candlelit-cobalt"]],
    featured: true,
    order: 4,
    seo: seo(
      "Bridal Hammam & Wedding Moroccan Bath in Abu Dhabi | Lalla Zina",
      "A private Moroccan bridal bath in Abu Dhabi for the bride and her guests, with candlelight, sweets and traditional treatments. Ask for a plan on WhatsApp.",
    ),
  },
  {
    slug: "relaxing-massage",
    name: "Relaxing massage",
    category: massage,
    summary: "Gentle and rhythmic, to lower stress and help you switch off.",
    body: rich(
      "Long, flowing strokes at a calm, even pace. This is the massage to choose when you are tired, when your mind is busy, or when it is your first visit.",
      "It follows a Moroccan bath beautifully, while the muscles are still warm.",
    ),
    options: [{ minutes: 60, price: 129 }],
    image: images["massage-relaxing"],
    gallery: [images["massage-room"], images["swan-towel"]],
    featured: true,
    order: 1,
    seo: seo(
      "Relaxing Massage for Ladies, AED 129 | Lalla Zina, Abu Dhabi",
      "A gentle one-hour relaxing massage for women in Corniche, Abu Dhabi. AED 129, or AED 189 with a Moroccan bath. Book on WhatsApp.",
    ),
  },
  {
    slug: "deep-tissue-massage",
    name: "Deep tissue massage",
    category: massage,
    summary: "Firm pressure for knots and muscles that stay tight.",
    body: rich(
      "Slower and firmer than a relaxing massage. Your therapist works through the surface to the deeper layers of muscle, staying longer on the places that hold tension.",
      "Tell her how much pressure feels right. It should be strong, never painful.",
    ),
    options: [{ minutes: 60, price: 250 }],
    image: images["massage-deep-tissue"],
    gallery: [],
    featured: true,
    order: 2,
    seo: seo(
      "Deep Tissue Massage for Ladies in Abu Dhabi | Lalla Zina",
      "One hour of firm deep tissue massage for tight muscles and knots, for women only, in Corniche, Abu Dhabi. AED 250.",
    ),
  },
  {
    slug: "hot-stone-massage",
    name: "Hot stone massage",
    category: massage,
    summary: "Heated volcanic stones that let the warmth reach deep into the muscle.",
    body: rich(
      "Smooth volcanic stones are warmed, placed along the body and used as part of the massage. The heat does half the work, so tight muscles let go without hard pressure.",
      "Take ninety minutes if you can. The extra half hour costs AED 29.",
    ),
    options: [
      { minutes: 60, price: 250 },
      { minutes: 90, price: 279 },
    ],
    image: images["massage-hot-stone"],
    gallery: [],
    featured: true,
    order: 3,
    seo: seo(
      "Hot Stone Massage for Ladies in Abu Dhabi | Lalla Zina",
      "Hot stone massage with heated volcanic stones for women in Corniche, Abu Dhabi. 60 minutes AED 250, 90 minutes AED 279.",
    ),
  },
  {
    slug: "madero-therapy-massage",
    name: "Madero massage",
    category: massage,
    summary: "Wooden rollers, cups and boards, used to contour and stimulate.",
    body: rich(
      "Maderotherapy, or wood therapy, is a body massage given with wooden tools. Nothing else is needed: no machines, just wood and natural massage oil.",
      "## The tools",
      "Each one is shaped for a different part of the body: textured rollers, contoured cups and sculpting boards. Your therapist moves between them as she works.",
      "## What it feels like",
      "Firm, rhythmic and warming. The repeated rolling stimulates the circulation and the skin, and many guests choose it to help with the look of cellulite and to feel lighter.",
      "## One visit or several",
      "A single session is a good introduction. For results that build, guests usually book a course of six.",
    ),
    options: [{ minutes: 60, price: 250 }],
    image: images["massage-madero"],
    gallery: [
      images["madero-tools"],
      images["madero-roller"],
      images["madero-cup"],
      images["madero-board"],
    ],
    featured: true,
    order: 4,
    seo: seo(
      "Madero Therapy Massage in Abu Dhabi | Lalla Zina Ladies’ Spa",
      "Maderotherapy (wood therapy) body contouring massage for women in Corniche, Abu Dhabi. AED 250 for an hour, or six sessions for AED 995.",
    ),
  },
  {
    slug: "lymphatic-drainage-massage",
    name: "Lymphatic drainage",
    category: massage,
    summary: "Light, precise pumping strokes that help the body shift excess fluid.",
    body: rich(
      "Your lymphatic system carries waste and excess fluid out of the tissues. Unlike the blood, it has no heart to pump it. It relies on movement, breathing and touch.",
      "## How it works",
      "The therapist uses very light, rhythmic strokes that follow the direction of the lymph. It is much gentler than a muscle massage: pressing harder would not help.",
      "## Why guests choose it",
      "To ease the feeling of heaviness and water retention, and to feel lighter and less puffy. No miracles, just balance that brings out the best version of your body.",
      "## After surgery or with a medical condition",
      "Please speak to your doctor first, and tell us when you book so we can advise you honestly.",
    ),
    options: [{ minutes: 60, price: 250 }],
    image: images["massage-lymphatic"],
    gallery: [images["lymphatic-therapist"], images["lymphatic-abdomen"]],
    featured: true,
    order: 5,
    seo: seo(
      "Lymphatic Drainage Massage in Abu Dhabi | Lalla Zina",
      "Gentle lymphatic drainage massage by specialist therapists, for women only, in Corniche, Abu Dhabi. One hour AED 250, or 15 sessions AED 995.",
    ),
  },
  {
    slug: "thai-massage",
    name: "Thai massage",
    category: massage,
    summary: "New at Lalla Zina: the traditional technique of stretching and pressure.",
    body: rich(
      "New on our menu. Traditional Thai massage combines steady pressure with slow, assisted stretches, so you leave feeling both rested and more mobile.",
      "A good choice if you sit for long hours or train often.",
    ),
    options: [{ minutes: 60, price: 250 }],
    image: images["massage-thai"],
    gallery: [],
    featured: true,
    order: 6,
    seo: seo(
      "Thai Massage for Ladies in Abu Dhabi | Lalla Zina",
      "Traditional Thai massage with stretching and pressure, for women only, in Corniche, Abu Dhabi. One hour AED 250. Book on WhatsApp.",
    ),
  },
  {
    slug: "herbal-compress-massage",
    name: "Herbal compress massage",
    category: massage,
    summary: "Warm bundles of herbs pressed along the back and shoulders.",
    body: rich(
      "Herbs are wrapped in cloth, warmed, and pressed and rolled over the body between massage strokes.",
      "The steady warmth and the scent make this one of the most comforting treatments we offer.",
    ),
    options: [{ minutes: 60, price: 250 }],
    image: images["massage-herbal-compress"],
    gallery: [],
    featured: true,
    order: 7,
    seo: seo(
      "Herbal Compress Massage for Ladies in Abu Dhabi | Lalla Zina",
      "Warm herbal compress massage for women in Corniche, Abu Dhabi. One hour AED 250 at Lalla Zina Hammam & Spa.",
    ),
  },
  {
    slug: "reflexology",
    name: "Reflexology",
    category: massage,
    summary: "Pressure points on the feet, worked slowly and precisely.",
    body: rich(
      "A massage for the feet that the whole body feels. Your therapist works through the pressure points of the sole one by one.",
      "It is a lovely way to finish a bath, or a short break if you have only fifteen minutes.",
    ),
    options: [
      { minutes: 15, price: 39 },
      { minutes: 30, price: 59 },
    ],
    image: images["massage-reflexology"],
    gallery: [],
    featured: true,
    order: 8,
    seo: seo(
      "Foot Reflexology for Ladies in Abu Dhabi | Lalla Zina",
      "Foot reflexology for women in Corniche, Abu Dhabi. 15 minutes AED 39, 30 minutes AED 59. Add it to a Moroccan bath or massage.",
    ),
  },
  {
    slug: "head-and-shoulder-massage",
    name: "Head and shoulder massage",
    category: massage,
    summary: "For desk-tired necks and the tension that turns into a headache.",
    body: rich(
      "Half an hour on the places where a working day settles: the shoulders, the neck and the scalp.",
      "Easy to fit in before the evening, or to add to another treatment.",
    ),
    options: [{ minutes: 30, price: 59 }],
    image: images["massage-head-shoulder"],
    gallery: [],
    featured: true,
    order: 9,
    seo: seo(
      "Head & Shoulder Massage for Ladies in Abu Dhabi | Lalla Zina",
      "A 30-minute head, neck and shoulder massage for women in Corniche, Abu Dhabi. AED 59 at Lalla Zina Hammam & Spa.",
    ),
  },
  {
    slug: "basic-facial",
    name: "Basic facial",
    category: facial,
    summary:
      "Cleanse, gentle exfoliation, steam or massage, then a mask and moisturiser chosen for your skin.",
    body: rich(
      "Everything the skin needs to stay clear and healthy, and nothing it does not.",
      "It starts with a thorough cleanse and a gentle exfoliation. A light massage or steam softens the pores, so that the mask chosen for your skin can do its work. We finish with a good moisturiser to hydrate and protect.",
    ),
    options: [{ minutes: null, price: 139 }],
    image: images["facial-mask"],
    gallery: [images["facial-cleanse"], images["facial-device"]],
    featured: true,
    order: 1,
    seo: seo(
      "Basic Facial for Ladies, AED 139 | Lalla Zina, Abu Dhabi",
      "Cleansing facial with exfoliation, mask and moisturiser for women in Corniche, Abu Dhabi. AED 139, or AED 199 with a Moroccan bath.",
    ),
  },
  {
    slug: "dr-renaud-facial",
    name: "Dr Renaud facial",
    category: facial,
    summary:
      "The French botanical line Docteur Renaud: a raspberry or chamomile cleanse, a plant-based peel and a vitamin-rich mask.",
    body: rich(
      "A facial with Docteur Renaud, the Paris skincare house known for its botanical formulas.",
      "It opens with a raspberry or chamomile cleanse, followed by a plant-based peel to refine the skin. A vitamin-rich Dr Renaud mask then rests while you do the same.",
      "The result is soft, bright and balanced skin.",
    ),
    options: [{ minutes: null, price: null }],
    image: images["facial-dr-renaud"],
    gallery: [images["facial-steam"], images["facial-gloves"]],
    featured: true,
    order: 2,
    seo: seo(
      "Dr Renaud Facial for Ladies in Abu Dhabi | Lalla Zina",
      "Premium facial with French botanical skincare by Docteur Renaud, for women in Corniche, Abu Dhabi. Ask for the price on WhatsApp.",
    ),
  },
];

const pack = (
  order: number,
  slug: string,
  name: string,
  price: number,
  includes: string[],
  rest: Partial<SpaPackage> = {},
): SpaPackage => ({
  slug,
  name,
  includes,
  price,
  priceBefore: null,
  note: null,
  featured: false,
  order,
  ...rest,
});

const BATH = "Moroccan bath";
const RELAX = "60-minute relaxing massage";

export const packages: SpaPackage[] = [
  pack(1, "bath-and-massage", "Bath and massage", 189, [BATH, RELAX], {
    priceBefore: 228,
    note: "Limited offer",
    featured: true,
  }),
  pack(2, "lalla-nour", "Lalla Nour", 229, [BATH, "Ghassoul clay", "Rose water", RELAX], { featured: true }),
  pack(3, "happiness", "Happiness", 379, [BATH, "Hair oil or cream", "Oud or coffee scrub", "30-minute madero massage", "Basic facial"], { featured: true }),
  pack(4, "joy", "Joy", 389, [BATH, "Hair oil or cream", "Oud or coffee scrub", RELAX, "Basic facial"], { featured: true }),
  pack(5, "bath-and-facial", "Bath and facial", 199, [BATH, "Basic facial"]),
  pack(6, "bath-facial-and-massage", "Bath, facial and massage", 299, [BATH, "Basic facial", "60-minute massage"]),
];

/**
 * Found on the old site with conflicting or doubtful prices. They go into the
 * CMS as drafts: check the price, then press Publish.
 */
export const unconfirmedPackages: SpaPackage[] = [
  pack(7, "lalla-baya", "Lalla Baya", 205, [BATH, "Hair cream", "Oud or coffee scrub", "15-minute reflexology"]),
  pack(8, "lalla-salma", "Lalla Salma", 195, [BATH, "Hair cream", RELAX]),
  pack(9, "lalla-mariam", "Lalla Mariam", 225, [BATH, "Basic facial", "30-minute reflexology"]),
  pack(10, "lalla-mammouna", "Lalla Mammouna", 259, ["Dr Renaud facial", "30-minute reflexology"]),
];

export const courses: Course[] = [
  { slug: "relaxing-course", name: "Relaxing massage", sessions: 6, minutes: 60, price: 595, order: 1 },
  { slug: "lymphatic-course", name: "Lymphatic drainage", sessions: 15, minutes: 30, price: 995, order: 2 },
  { slug: "madero-course", name: "Madero massage", sessions: 6, minutes: 60, price: 995, order: 3 },
  { slug: "slimming-course", name: "Slimming massage", sessions: 7, minutes: 45, price: 1150, order: 4 },
  { slug: "combo-course", name: "Lymphatic and madero", sessions: 15, minutes: 30, price: 1200, order: 5 },
];
