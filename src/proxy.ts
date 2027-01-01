import { NextResponse, type NextRequest } from "next/server";
import { GONE, GONE_PARAMETERS } from "@/config/redirects";

const GONE_PAGE = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Page removed | Lalla Zina</title><body style="font:18px/1.6 system-ui;max-width:32rem;margin:20vh auto;padding:0 1.5rem;background:#faf6ec;color:#1c160c"><h1 style="font-weight:400">This page has been removed</h1><p><a href="/" style="color:#7a5c1e">Go to the Lalla Zina homepage</a></p></body></html>`;

/** Answers "410 Gone" for what is left of the old theme. See src/config/redirects.ts. */
export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const isGone =
    GONE.some((pattern) => pattern.test(pathname)) || [...searchParams.keys()].some((key) => GONE_PARAMETERS.test(key));
  if (!isGone) return NextResponse.next();
  return new NextResponse(GONE_PAGE, { status: 410, headers: { "content-type": "text/html; charset=utf-8" } });
}

export const config = { matcher: ["/((?!_next/|images/|studio|api/).*)"] };
