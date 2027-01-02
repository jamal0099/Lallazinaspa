import { cn } from "@/lib/utils";

/** The pointed lattice from the tile border that runs round the hammam wall. */
export function TileFrieze({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={cn("block h-11 w-full", className)}>
      <defs>
        <pattern id="lz-tile" width="44" height="44" patternUnits="userSpaceOnUse">
          <path
            d="M22 1L27.5 9.5Q29.5 14.5 34.5 16.5L43 22L34.5 27.5Q29.5 29.5 27.5 34.5L22 43L16.5 34.5Q14.5 29.5 9.5 27.5L1 22L9.5 16.5Q14.5 14.5 16.5 9.5Z"
            fill="currentColor"
          />
          <path
            d="M0 11L4 4L11 0H0ZM44 11L40 4L33 0H44ZM0 33L4 40L11 44H0ZM44 33L40 40L33 44H44Z"
            fill="currentColor"
            opacity=".55"
          />
        </pattern>
      </defs>
      <rect width="100%" height="44" fill="url(#lz-tile)" />
    </svg>
  );
}
