import type { Faq } from "@/types/content";
import { rich } from "./rich-text";

export const faqs: Faq[] = [
  {
    question: "Do I need to book in advance?",
    answer: rich(
      "We recommend it. Booking ahead means your private room and therapist are ready when you arrive, and your visit is never rushed. Message us on WhatsApp or call, and we will find you a time.",
    ),
    topic: "Booking",
    order: 1,
  },
  {
    question: "How long does a Moroccan bath take?",
    answer: rich(
      "A standard session takes 45 minutes to an hour, depending on the package. Extra scrubs, or hair and skin treatments, add more time. The Royal and bridal hammam take longer still.",
    ),
    topic: "Treatments",
    order: 2,
  },
  {
    question: "How can I pay?",
    answer: rich("We accept cash, Visa and Mastercard for every treatment and package."),
    topic: "Visiting",
    order: 3,
  },
  {
    question: "Is there parking?",
    answer: rich(
      "Yes. We have parking reserved for our guests at the building, so you can arrive and come straight up.",
    ),
    topic: "Visiting",
    order: 4,
  },
  {
    question: "Is the spa for women only?",
    answer: rich("Yes. Lalla Zina is a ladies’ spa."),
    topic: "Visiting",
    order: 5,
  },
  {
    question: "Do your prices include VAT?",
    answer: rich("No. 5% VAT is added to all treatments, packages and offers at the spa."),
    topic: "Booking",
    order: 6,
  },
];
