import type { FixedPage } from "@/config/routes";
import type { Page } from "@/types/content";
import { images } from "./images";
import { rich } from "./rich-text";

const page = (
  slug: FixedPage,
  heading: string,
  intro: string | null,
  seo: { title: string; description: string },
  rest: Partial<Page> = {},
): Page => ({
  slug,
  heading,
  intro,
  image: null,
  body: [],
  seo: { ...seo, image: null, hideFromSearch: null },
  ...rest,
});

export const pages: Page[] = [
  page(
    "about",
    "A Moroccan hammam in the middle of Abu Dhabi",
    "Lalla Zina is a ladies’ spa on the Corniche, where Moroccan tradition and modern comfort share the same rooms.",
    {
      title: "About Lalla Zina | Moroccan Ladies’ Spa in Abu Dhabi",
      description:
        "Meet Lalla Zina: a ladies-only Moroccan hammam and spa on the Abu Dhabi Corniche, with Moroccan therapists, private rooms and mint tea.",
    },
    {
      image: images["reception-niche"],
      body: rich(
        "We believe self-care is an art form, and that it starts before the treatment does: with the warmth of the lounge, a glass of mint tea and someone who is glad to see you.",
        "From there you choose your own way through. The hammam is the heart of the spa, with its blue tiles and brass bowls. Around it are quiet rooms for massage and facials.",
        "## The people",
        "Our team of therapists is Moroccan, and so is the ritual they keep: the soaps, the clays, the glove and the unhurried pace.",
        "## The place",
        "You will find us on the first floor of Rotana Mall, close to the Corniche. The spa is for women only, every day from 10 am to 10 pm.",
      ),
    },
  ),
  page(
    "lalla-zina-packages",
    "Packages",
    "A bath with everything that goes well after it, at one price.",
    {
      title: "Spa Packages for Ladies in Abu Dhabi | Lalla Zina",
      description:
        "Moroccan bath packages with massage, facial and scrubs for women in Corniche, Abu Dhabi, from AED 189. Massage courses from AED 595.",
    },
  ),
  page(
    "offers",
    "Offers",
    "What is on at the moment. Mention the offer when you book.",
    {
      title: "Spa Offers in Abu Dhabi for Ladies | Lalla Zina",
      description:
        "Current offers on Moroccan baths, massage and lymphatic drainage at Lalla Zina ladies’ spa in Corniche, Abu Dhabi.",
    },
  ),
  page(
    "pricing",
    "Full price list",
    "Every treatment, package and course in one place.",
    {
      title: "Spa Prices in Abu Dhabi: Moroccan Bath, Massage, Facial | Lalla Zina",
      description:
        "The full Lalla Zina price list. Moroccan bath AED 99, relaxing massage AED 129, basic facial AED 139, packages from AED 189. Ladies only.",
    },
  ),
  page(
    "gallery",
    "Inside the spa",
    "Our own rooms, photographed as you will find them.",
    {
      title: "Gallery | Lalla Zina Hammam & Spa, Abu Dhabi",
      description:
        "See the blue-tiled hammam, lounge and treatment rooms of Lalla Zina, a Moroccan ladies’ spa in Corniche, Abu Dhabi.",
    },
  ),
  page(
    "contact",
    "Contact and booking",
    "WhatsApp is the quickest way to get a time. We are also happy to hear from you by phone.",
    {
      title: "Contact & Booking | Lalla Zina Spa, Corniche Abu Dhabi",
      description:
        "Book at Lalla Zina ladies’ spa: WhatsApp, phone, address and opening hours. Rotana Mall, 1st floor, Al Bateen, Abu Dhabi. Daily 10 am to 10 pm.",
    },
  ),
  page(
    "faq",
    "Questions",
    "If yours is not here, send it to us on WhatsApp and we will gladly answer.",
    {
      title: "Questions About Your Visit | Lalla Zina Spa, Abu Dhabi",
      description:
        "Booking, parking, payment and how long a Moroccan bath takes: answers about visiting Lalla Zina ladies’ spa in Abu Dhabi.",
    },
  ),
  page(
    "blog",
    "Journal",
    "Notes on the hammam, massage and looking after your skin.",
    {
      title: "Journal | Lalla Zina Hammam & Spa, Abu Dhabi",
      description:
        "Articles on the Moroccan bath, lymphatic drainage, maderotherapy and skin care from Lalla Zina ladies’ spa in Abu Dhabi.",
    },
  ),
  page(
    "hammam-scrubs",
    "Scrubs and clays",
    "Each of these can be added to your bath. They come from Moroccan mountains, deserts and gardens, and every family has its favourite.",
    {
      title: "Moroccan Hammam Scrubs: Ghassoul, Nila, Sidr | Lalla Zina",
      description:
        "Ghassoul clay, blue nila, sidr, tabrima, akar fassi, oud and coffee scrubs for your Moroccan bath at Lalla Zina, Abu Dhabi.",
    },
    { image: images["scrub-tray-flatlay"] },
  ),
  page(
    "privacy-policy",
    "Privacy policy",
    null,
    {
      title: "Privacy Policy | Lalla Zina Hammam & Spa",
      description:
        "How Lalla Zina Hammam & Spa collects, uses and protects your personal information.",
    },
    {
      body: rich(
        "At Lalla Zina Hammam & Spa we are committed to protecting your privacy and to handling your personal information safely and responsibly. This policy explains what we collect, how we use it and how we protect it when you visit our spa, use our services or contact us.",
        "## 1. Information we collect",
        "We may collect:",
        "- Your full name, phone number and email address",
        "- Appointment and booking details",
        "- Payment information, processed securely by third-party providers",
        "- Limited health information relevant to your treatment, such as allergies, skin conditions or medical concerns",
        "- Website usage data, such as your IP address, cookies and similar technologies",
        "## 2. How we use it",
        "- To schedule and manage appointments",
        "- To provide treatments that are suited to you",
        "- To contact you about bookings, promotions or updates",
        "- To improve our services",
        "- To comply with legal and regulatory requirements",
        "## 3. Sharing",
        "We do not sell or rent your personal information. We may share it with trusted service providers, such as payment processors, or with legal authorities when the law requires it or to protect our rights. All third parties are obliged to keep your information confidential and secure.",
        "When you book through WhatsApp, your message is also handled by WhatsApp under its own privacy policy.",
        "## 4. Security",
        "We use appropriate technical and organisational measures to protect your information against unauthorised access, alteration, disclosure or destruction.",
        "## 5. How long we keep it",
        "Only for as long as we need it for the purposes above, to meet legal obligations, and to resolve disputes.",
        "## 6. Your rights",
        "Depending on the laws that apply in the UAE, you may have the right to see your personal data, correct it, ask us to delete it, and withdraw your consent to marketing messages. To use these rights, please contact us.",
        "## 7. Cookies",
        "Our website may use cookies to measure visits and improve your experience. You can decline cookies in your browser settings.",
        "## 8. Links to other sites",
        "Our website links to other sites, such as Google Maps and Instagram. We are not responsible for their privacy practices.",
        "## 9. Changes",
        "We may update this policy from time to time. The latest version is always on this page.",
        "## 10. Contact",
        "For any question about this policy or your data, call 02 667 7030 or write to lallazina.spa@gmail.com.",
      ),
    },
  ),
];
