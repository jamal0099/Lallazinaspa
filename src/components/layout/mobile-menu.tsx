"use client";

import { Menu, X } from "lucide-react";
import { Dialog } from "radix-ui";
import { useState } from "react";
import { WhatsappIcon } from "@/components/brand/social-icons";
import { ButtonLink, SmartLink } from "@/components/ui/button";
import { GENERAL_ENQUIRY, whatsappUrl } from "@/lib/booking";
import { formatDays, formatHours } from "@/lib/format";
import type { SiteSettings } from "@/types/content";

export function MobileMenu({ settings }: { settings: SiteSettings }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger aria-label="Open menu" className="-mr-3 grid size-12 place-items-center lg:hidden">
        <Menu className="size-7" strokeWidth={1.25} />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          className="on-black fixed inset-0 z-50 flex flex-col overflow-y-auto bg-black px-gutter pb-8 text-ivory"
        >
          <div className="flex h-18 shrink-0 items-center justify-between">
            <Dialog.Title className="font-display text-2xl text-champagne">{settings.name}</Dialog.Title>
            <Dialog.Close aria-label="Close menu" className="-mr-3 grid size-12 place-items-center">
              <X className="size-7" strokeWidth={1.25} />
            </Dialog.Close>
          </div>
          <nav aria-label="Main" className="my-auto py-6">
            <ul>
              {settings.navigation.map((item) => (
                <li key={item.href} className="border-b border-champagne/25">
                  <SmartLink href={item.href} onClick={close} className="block py-3 font-display text-[1.875rem] leading-tight">
                    {item.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
            <ul className="mt-6 grid grid-cols-2 gap-x-6 text-sand">
              {settings.footerNavigation.map((item) => (
                <li key={item.href}>
                  <SmartLink href={item.href} onClick={close} className="flex min-h-11 items-center">{item.label}</SmartLink>
                </li>
              ))}
            </ul>
          </nav>
          <ButtonLink href={whatsappUrl(settings.whatsapp, GENERAL_ENQUIRY)} onClick={close}>
            <WhatsappIcon className="size-5" />
            Book on WhatsApp
          </ButtonLink>
          <p className="mt-5 text-center text-champagne">
            {formatDays(settings.hours[0].days)}, {formatHours(settings.hours[0])}
          </p>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
