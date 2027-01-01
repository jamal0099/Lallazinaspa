import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";

async function leavePreview() {
  "use server";
  (await draftMode()).disable();
}

/** Only for editors: click-to-edit in the Studio, and a reminder that drafts are showing. */
export function PreviewTools() {
  return (
    <>
      <VisualEditing />
      <form action={leavePreview} className="fixed bottom-20 left-4 z-40 flex items-center gap-4 bg-ivory px-5 py-3 text-ink ring-1 ring-ink lg:bottom-6">
        <p>Preview with unpublished changes</p>
        <button type="submit" className="min-h-11 underline underline-offset-4">Leave</button>
      </form>
    </>
  );
}
