import type { Scrub } from "@/types/content";
import { images } from "./images";

const scrub = (order: number, slug: string, name: string, origin: string | null, image: Scrub["image"], text: string): Scrub => ({
  slug, name, origin, text, image, order,
});

export const scrubs: Scrub[] = [
  scrub(1, "ghassoul", "Ghassoul", "Lava clay from the Atlas Mountains", images["scrub-ghassoul"],
    "A mineral-rich clay that draws excess oil and impurities from the skin and scalp without stripping them. Leaves the skin feeling firm and clear."),
  scrub(2, "sidr", "Sidr", "Ground leaves of the jujube tree", images["scrub-sidr"],
    "Used as a natural shampoo and a body mask. It cleans gently, comforts sensitive skin and leaves the hair full and glossy."),
  scrub(3, "nila", "Nila", "Blue mineral powder from the Sahara", images["scrub-nila"],
    "The blue of Saharan beauty rituals. Smoothed on in the warmth of the hammam, it is loved for the bright, even look it gives the skin."),
  scrub(4, "tabrima", "Tabrima", "A Moroccan blend of more than ten herbs", images["scrub-tabrima"],
    "Dried roses, lavender, henna and other herbs in one fragrant body mask, which leaves a soft, rosy warmth on the skin."),
  scrub(5, "akar-fassi", "Akar Fassi", "Poppy petals and pomegranate bark", images["scrub-akar-fassi"],
    "A vivid red powder, often mixed with ghassoul or rose water, that gives the skin a fresh flush and a finer texture."),
  scrub(6, "oud", "Oud scrub", null, images["scrub-oud"],
    "Infused with precious oud resin. Rich, moisturising, and the scent stays with you for hours."),
  scrub(7, "coffee", "Coffee scrub", null, images["scrub-coffee"],
    "An energising scrub that wakes up the circulation and leaves the skin feeling smooth."),
  scrub(8, "brightening", "White scrub", null, images["scrub-white"],
    "Made for the areas that need more attention, such as elbows and knees, for a brighter, more even look."),
];
