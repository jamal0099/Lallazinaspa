import { cn } from "@/lib/utils";

const RIBS = 56;
const R = 1000;

/** Rounded so the server and the browser print identical numbers. */
const at = (angle: number, radius: number) =>
  `${(Math.sin(angle) * radius).toFixed(2)} ${(-Math.cos(angle) * radius).toFixed(2)}`;

const ribs = Array.from({ length: RIBS }, (_, i) => {
  const step = (Math.PI * 2) / RIBS;
  const start = (i - 0.5) * step;
  const end = start + step;
  // Distance from the apex, so the light spreads down both sides at once.
  const fromTop = Math.min(i, RIBS - i);
  return {
    shape: `M0 0L${at(start, R)}L${at(end, R)}Z`,
    edge: `M0 0L${at(start, R)}`,
    shaded: i % 2 === 0,
    delay: fromTop * 45,
  };
});

/**
 * The plaster ribs that fan out behind the niche in the lounge, continued
 * across the page. Place it inside a positioned parent, centred on an arch.
 */
export function Shell({
  className,
  animate = false,
}: {
  className?: string;
  animate?: boolean;
}) {
  return (
    <svg
      viewBox="-1000 -1000 2000 2000"
      aria-hidden="true"
      className={cn("pointer-events-none absolute aspect-square", className)}
    >
      {ribs.map((rib) => (
        <g
          key={rib.edge}
          className={animate ? "rib" : undefined}
          style={animate ? { animationDelay: `${rib.delay}ms` } : undefined}
        >
          {rib.shaded && <path d={rib.shape} className="fill-umber" />}
          <path
            d={rib.edge}
            className="stroke-champagne/35"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      ))}
    </svg>
  );
}
