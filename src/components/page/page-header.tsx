import type { ReactNode } from "react";
import type { Crumb } from "@/lib/structured-data";
import { Breadcrumbs } from "./breadcrumbs";

/** Opening of the quieter pages: no photo, straight to the content. */
export function PageHeader({
  trail,
  heading,
  intro,
  children,
}: {
  trail: Crumb[];
  heading: string;
  intro?: string | null;
  children?: ReactNode;
}) {
  return (
    <header className="wrap pt-6 pb-12 lg:pt-9 lg:pb-16">
      <Breadcrumbs trail={trail} className="text-bronze" />
      <h1 className="mt-6 max-w-[16ch] text-hero lg:mt-10">{heading}</h1>
      {intro && <p className="mt-6 max-w-[48ch] text-lead text-ink-soft lg:mt-8">{intro}</p>}
      {children}
    </header>
  );
}
