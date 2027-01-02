"use client";

import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <main id="main" className="wrap py-section">
      <h1 className="max-w-[16ch] text-hero">Something went wrong on our side</h1>
      <p className="mt-6 max-w-[44ch] text-lead text-ink-soft">Please try again. You can also reach us on WhatsApp with the button on this page.</p>
      <button type="button" onClick={reset} className="mt-8 min-h-14 bg-gold px-7 font-medium text-black hover:bg-gold-soft">Try again</button>
    </main>
  );
}
