import type { SiteSettings } from "@/types/content";
import { images } from "./images";

export const settings: SiteSettings = {
  name: "Lalla Zina",
  legalName: "Lalla Zina Hammam & Spa",
  whatsapp: "971501933699",
  phones: [
    { label: "Reception", display: "02 667 7030", tel: "+97126677030" },
    { label: "Mobile", display: "054 318 8330", tel: "+971543188330" },
  ],
  email: "lallazina.spa@gmail.com",
  address: [
    "Rotana Mall, 1st floor",
    "behind Prestige Car",
    "Al Bateen W10, Abu Dhabi",
  ],
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Lalla+Zina+Hammam+%26+Spa+Center+Abu+Dhabi",
  // Left empty because the old site does not give exact coordinates.
  location: null,
  hours: [
    {
      days: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
      opens: "10:00",
      closes: "22:00",
    },
  ],
  payment: "Cash, Visa and Mastercard",
  vatNote: "Prices are in AED. 5% VAT is added at the spa.",
  social: {
    instagram: "https://www.instagram.com/lalla_zina__/",
    facebook: "https://www.facebook.com/Lallazinaspa",
  },
  navigation: [
    { label: "Moroccan bath", href: "/hammam-in-abu-dhabi/" },
    { label: "Massage", href: "/massage-in-abu-dhabi/" },
    { label: "Facials", href: "/facial-in-abu-dhabi/" },
    { label: "Packages", href: "/lalla-zina-packages/" },
    { label: "Gallery", href: "/gallery/" },
    { label: "Find us", href: "/contact/" },
  ],
  footerNavigation: [
    { label: "About us", href: "/about/" },
    { label: "Offers", href: "/offers/" },
    { label: "Full price list", href: "/pricing/" },
    { label: "Scrubs and clays", href: "/hammam-scrubs/" },
    { label: "Questions", href: "/faq/" },
    { label: "Journal", href: "/blog/" },
    { label: "Privacy policy", href: "/privacy-policy/" },
  ],
  tracking: {
    googleTagManager: "GTM-TDPP3KTS",
    googleAnalytics: "GT-K5Q7WMKT",
    metaPixel: null,
  },
  seo: {
    title: "Lalla Zina | Ladies’ Spa in Corniche, Abu Dhabi",
    description:
      "Ladies-only Moroccan bath, massage and facials on the Abu Dhabi Corniche. Open daily 10 am to 10 pm. Book on WhatsApp.",
    image: images["share-lounge"],
    hideFromSearch: null,
  },
};
