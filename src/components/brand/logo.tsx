import { cn } from "@/lib/utils";
import { EMBLEM, WORDMARK } from "./logo-paths";

/** The khamsa emblem on its own. Decorative: the parent names the link. */
export function Emblem({ className }: { className?: string }) {
  return (
    <svg
      viewBox="34 4 132 132"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      dangerouslySetInnerHTML={{ __html: EMBLEM }}
    />
  );
}

/** Arabic and Latin wordmark. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="4 116 192 80"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      dangerouslySetInnerHTML={{ __html: WORDMARK }}
    />
  );
}

/** Wordmark then emblem, as in the spa's own horizontal logo. */
export function LogoHorizontal({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <Wordmark className="h-[92%] w-auto" />
      <Emblem className="h-full w-auto" />
    </span>
  );
}
