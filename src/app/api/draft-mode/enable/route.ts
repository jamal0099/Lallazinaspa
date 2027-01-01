import { defineEnableDraftMode } from "next-sanity/draft-mode";
import { getClient } from "@/sanity/client";
import { isSanityConfigured } from "@/sanity/env";

/**
 * The Studio opens this address to start a preview. Sanity issues a one-time
 * secret for it, which is checked here, so visitors cannot switch drafts on.
 */
export async function GET(request: Request) {
  const token = process.env.SANITY_API_READ_TOKEN;
  if (!isSanityConfigured || !token) {
    return new Response("Preview needs the Sanity project ID and SANITY_API_READ_TOKEN.", { status: 503 });
  }
  return defineEnableDraftMode({ client: getClient().withConfig({ token }) }).GET(request);
}
