import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center justify-center gap-3 text-[1.0625rem] font-medium transition-colors duration-300";

const variants = {
  /** One per view: the booking action. */
  gold: "min-h-14 bg-gold px-7 text-black hover:bg-gold-soft",
  outline:
    "min-h-14 border border-current px-7 hover:bg-gold hover:border-gold hover:text-black",
  /** Secondary action beside a gold button. */
  quiet:
    "min-h-11 underline decoration-1 underline-offset-8 decoration-champagne hover:decoration-gold",
} as const;

export function ButtonLink({
  variant = "gold",
  className,
  external,
  ...props
}: ComponentProps<"a"> & {
  variant?: keyof typeof variants;
  external?: boolean;
}) {
  return (
    <a
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
      className={cn(base, variants[variant], className)}
    />
  );
}
