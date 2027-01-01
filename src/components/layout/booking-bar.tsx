import { Phone } from "lucide-react";
import { WhatsappIcon } from "@/components/brand/social-icons";
import { GENERAL_ENQUIRY, whatsappUrl } from "@/lib/booking";
import type { SiteSettings } from "@/types/content";

/** Always-present booking: a bar under the thumb on phones, a button on desktop. */
export function BookingBar({ settings }: { settings: SiteSettings }) {
  const href = whatsappUrl(settings.whatsapp, GENERAL_ENQUIRY);
  const phone = settings.phones[0];

  return (
    <aside aria-label="Book a visit">
      <div className="on-black fixed inset-x-0 bottom-0 z-30 grid grid-cols-[auto_1fr] bg-black pb-[env(safe-area-inset-bottom)] lg:hidden">
        <a href={`tel:${phone.tel}`} className="flex min-h-14 items-center gap-2.5 px-6 font-medium text-ivory">
          <Phone className="size-5" strokeWidth={1.5} aria-hidden="true" />
          Call
        </a>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-14 items-center justify-center gap-2.5 bg-gold font-medium text-black"
        >
          <WhatsappIcon className="size-5" />
          Book on WhatsApp
        </a>
      </div>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book on WhatsApp"
        className="fixed right-7 bottom-7 z-30 hidden size-15 place-items-center rounded-full bg-gold text-black ring-1 ring-black/20 transition-colors hover:bg-gold-soft lg:grid"
      >
        <WhatsappIcon className="size-7" />
      </a>
    </aside>
  );
}
