import { formatMinutes, formatPrice, optionKey } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { PriceOption } from "@/types/content";

/** One line per session length: "60 min  AED 250". */
export function TreatmentPrice({
  options,
  className,
}: {
  options: PriceOption[];
  className?: string;
}) {
  return (
    <span
      className={cn(
        "flex flex-col items-end gap-0.5 pt-1 text-right whitespace-nowrap tabular-nums",
        className,
      )}
    >
      {options.map((option) => (
        <span key={optionKey(option)}>
          {option.minutes && <span className="mr-3 opacity-70">{formatMinutes(option.minutes)}</span>}
          <span className="font-medium">{formatPrice(option.price)}</span>
        </span>
      ))}
    </span>
  );
}
