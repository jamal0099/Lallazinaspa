/** Builds a WhatsApp link with the message already written. */
export function whatsappUrl(number: string, message: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const GENERAL_ENQUIRY = "Hello Lalla Zina, I would like to book an appointment.";

/** Message for one treatment, e.g. from a "Book" link in a price list. */
export function treatmentMessage(name: string) {
  return `Hello Lalla Zina, I would like to book: ${name}.`;
}

export const packageMessage = (name: string) => treatmentMessage(`${name} package`);
export const offerMessage = (title: string) => treatmentMessage(`${title} (offer)`);
