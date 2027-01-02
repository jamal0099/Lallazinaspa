"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

/** Counts every WhatsApp and phone link on the site from one place. */
export function TrackClicks() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link) return;
      if (link.href.startsWith("https://wa.me/")) {
        track("whatsapp_click", { message: new URL(link.href).searchParams.get("text") ?? "" });
      } else if (link.protocol === "tel:") {
        track("phone_click", { number: link.pathname });
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
