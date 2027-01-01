"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Previous and next controls for a native sideways scroller. */
export function ScrollButtons({
  target,
  label,
  className,
}: {
  /** id of the scroller element */
  target: string;
  label: string;
  className?: string;
}) {
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = document.getElementById(target);
    if (!el) return;
    const update = () =>
      setEdge({
        start: el.scrollLeft < 8,
        end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8,
      });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [target]);

  const move = (direction: 1 | -1) => {
    const el = document.getElementById(target);
    el?.scrollBy({ left: direction * el.clientWidth * 0.7, behavior: "smooth" });
  };

  const button =
    "grid size-12 place-items-center border border-current transition-opacity disabled:opacity-30";

  return (
    <div className={cn("flex gap-3", className)}>
      <button type="button" className={button} disabled={edge.start} onClick={() => move(-1)} aria-label={`Previous ${label}`}>
        <ArrowLeft className="size-5" strokeWidth={1.5} />
      </button>
      <button type="button" className={button} disabled={edge.end} onClick={() => move(1)} aria-label={`Next ${label}`}>
        <ArrowRight className="size-5" strokeWidth={1.5} />
      </button>
    </div>
  );
}
