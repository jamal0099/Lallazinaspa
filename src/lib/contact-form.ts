import { z } from "zod";

/** Rules for the contact form, checked on the server. The browser shows the same messages. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please tell us your name.").max(80, "Please use a shorter name."),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{7,20}$/, "Please enter a phone number we can reach you on."),
  email: z.union([z.literal(""), z.email("Please check your email address.")]),
  message: z
    .string()
    .trim()
    .min(10, "Please write a few words about what you would like.")
    .max(2000, "Please keep your message under 2,000 letters."),
});

export type ContactFields = z.infer<typeof contactSchema>;

export type ContactState = {
  status: "idle" | "sent" | "error";
  message?: string;
  errors?: Partial<Record<keyof ContactFields, string>>;
  /** What the guest typed, so that nothing is lost when something is wrong. */
  values?: Partial<ContactFields>;
};

const MINIMUM_SECONDS = 3;

/**
 * Signs of an automatic message: the hidden field is filled in, the form was
 * sent faster than a person can type, or the text is mostly links.
 */
export function looksLikeSpam({ trap, seconds, message }: { trap: string; seconds: number; message: string }) {
  const links = message.match(/https?:\/\/|www\./gi)?.length ?? 0;
  return trap !== "" || !(seconds >= MINIMUM_SECONDS) || links > 1;
}

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 4;
const recent = new Map<string, number[]>();

/** At most a few messages per visitor in ten minutes, counted per server. */
export function isTooMany(visitor: string, now = Date.now()) {
  for (const [key, times] of recent) {
    if (times.every((t) => now - t > WINDOW_MS)) recent.delete(key);
  }
  const times = (recent.get(visitor) ?? []).filter((t) => now - t < WINDOW_MS);
  if (times.length >= MAX_PER_WINDOW) return true;
  recent.set(visitor, [...times, now]);
  return false;
}
