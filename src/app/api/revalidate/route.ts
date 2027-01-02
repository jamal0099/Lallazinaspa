import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { CONTENT_TAG } from "@/sanity/load";

/** Sanity calls this after every publish. The signature proves that it is Sanity. */
export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return new Response("SANITY_REVALIDATE_SECRET is not set.", { status: 503 });

  const { isValidSignature } = await parseBody(request, secret, true);
  if (!isValidSignature) return new Response("Invalid signature.", { status: 401 });

  // The editor should see the change on the first visit, so no stale copy is served.
  revalidateTag(CONTENT_TAG, { expire: 0 });
  return Response.json({ refreshed: true });
}
