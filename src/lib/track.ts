type Tools = {
  dataLayer?: unknown[];
  gtag?: (command: "event", name: string, details: object) => void;
  fbq?: (command: "track", name: string, details?: object) => void;
};

export type Conversion = "whatsapp_click" | "phone_click" | "contact_form_sent";

/** Reports one booking action to whichever statistics tools are switched on. */
export function track(name: Conversion, details: Record<string, string> = {}) {
  const tools = window as unknown as Tools;
  const data = { page_path: window.location.pathname, ...details };
  tools.dataLayer?.push({ event: name, ...data });
  tools.gtag?.("event", name, data);
  tools.fbq?.("track", name === "contact_form_sent" ? "Lead" : "Contact", data);
}
