import type { PriceOption } from "@/types/content";

const number = new Intl.NumberFormat("en-AE");

export function formatPrice(price?: number) {
  return price === undefined ? "On request" : `AED ${number.format(price)}`;
}

export function formatMinutes(minutes?: number) {
  return minutes === undefined ? null : `${minutes} min`;
}

export function optionKey(option: PriceOption) {
  return `${option.minutes ?? "any"}-${option.price ?? "ask"}`;
}
