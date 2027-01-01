import { homepage } from "@/content/homepage";
import { reviews } from "@/content/reviews";
import { settings } from "@/content/settings";
import { courses, packages, treatments } from "@/content/treatments";
import type { CategorySlug } from "@/types/content";

/**
 * The only module that knows where content comes from. Pages and components call
 * these functions and never import from `src/content`. Stage 5 replaces the
 * bodies with Sanity queries; nothing else has to change.
 */

const byOrder = (a: { order: number }, b: { order: number }) => a.order - b.order;

export async function getSettings() {
  return settings;
}

export async function getHomepage() {
  return homepage;
}

export async function getFeaturedTreatments(category: CategorySlug) {
  return treatments
    .filter((t) => t.category === category && t.featured)
    .sort(byOrder);
}

export async function getFeaturedPackages() {
  return packages.filter((p) => p.featured).sort(byOrder);
}

export async function getCourses() {
  return [...courses].sort(byOrder);
}

export async function getReviews() {
  return reviews;
}
