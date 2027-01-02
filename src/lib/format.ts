import type { OpeningHours, PriceOption, Weekday } from "@/types/content";

const number = new Intl.NumberFormat("en-AE");

export function formatPrice(price?: number | null) {
  return price == null ? "On request" : `AED ${number.format(price)}`;
}

export function formatMinutes(minutes?: number | null) {
  return minutes == null ? null : `${minutes} min`;
}

export function optionKey(option: PriceOption) {
  return `${option.minutes ?? "any"}-${option.price ?? "ask"}`;
}

/** "2027-03-31" becomes "31 March 2027", whatever the time zone of the server. */
export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
}

/** "22:30" becomes "10:30 pm". */
export function formatTime(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  const minutePart = minutes ? `:${String(minutes).padStart(2, "0")}` : "";
  return `${hours % 12 || 12}${minutePart} ${hours < 12 ? "am" : "pm"}`;
}

const WEEK: [Weekday, string][] = [
  ["mon", "Monday"],
  ["tue", "Tuesday"],
  ["wed", "Wednesday"],
  ["thu", "Thursday"],
  ["fri", "Friday"],
  ["sat", "Saturday"],
  ["sun", "Sunday"],
];

export const dayName = (day: Weekday) => WEEK.find(([key]) => key === day)![1];

/** "Monday to Friday" for days in a row, "Monday, Saturday" otherwise. */
export function formatDays(days: Weekday[]) {
  const positions = WEEK.flatMap(([key], i) => (days.includes(key) ? [i] : []));
  const first = positions[0];
  const last = positions[positions.length - 1];
  const inARow = positions.length > 2 && last - first === positions.length - 1;
  return inARow
    ? `${WEEK[first][1]} to ${WEEK[last][1]}`
    : positions.map((i) => WEEK[i][1]).join(", ");
}

export function formatHours({ opens, closes }: OpeningHours) {
  return `${formatTime(opens)} to ${formatTime(closes)}`;
}

/** For a heading in the middle of a sentence: "The Moroccan bath", "the Moroccan bath". */
export const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);
