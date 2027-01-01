import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

/** A price, with the usual one crossed out before it when there is one. */
export function PriceNow({ price, priceBefore, className }: { price: number; priceBefore?: number | null; className?: string }) {
  return (
    <p className={cn("text-item tabular-nums", className)}>
      {priceBefore && (
        <s className="mr-3 text-lg opacity-75">
          <span className="sr-only">Usually </span>
          {formatPrice(priceBefore)}
        </s>
      )}
      {formatPrice(price)}
    </p>
  );
}
