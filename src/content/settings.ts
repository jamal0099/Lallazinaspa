import type { SiteSettings } from "@/types/content";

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
  hours: [{ days: "Monday to Sunday", opens: "10 am", closes: "10 pm" }],
  payment: "Cash, Visa and Mastercard",
  vatNote: "Prices are in AED. 5% VAT is added at the spa.",
  social: {
    instagram: "https://www.instagram.com/lalla_zina__/",
    facebook: "https://www.facebook.com/Lallazinaspa",
  },
  // Homepage anchors while only the homepage exists. Stage 4 points these at
  // the real pages listed in docs/02-sitemap-and-redirects.md.
  navigation: [
    { label: "Moroccan bath", href: "#moroccan-bath" },
    { label: "Massage", href: "#massage" },
    { label: "Facials", href: "#facials" },
    { label: "Packages", href: "#packages" },
    { label: "Gallery", href: "#gallery" },
    { label: "Find us", href: "#find-us" },
  ],
};
