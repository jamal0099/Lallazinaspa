import { isSanityConfigured } from "@/sanity/env";
import { Studio } from "./studio";

export const generateStaticParams = () => [{ tool: [] }];

/** The CMS. Sanity asks for a login here; the site itself has no passwords. */
export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <p style={{ fontFamily: "system-ui", maxWidth: "34rem", margin: "20vh auto", padding: "0 1.5rem", lineHeight: 1.6 }}>
        The content editor is not connected yet. Add NEXT_PUBLIC_SANITY_PROJECT_ID to the environment variables and
        deploy again. The steps are in docs/04-cms-setup.md.
      </p>
    );
  }
  return <Studio />;
}
