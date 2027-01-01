import { treatmentMessage, whatsappUrl } from "@/lib/booking";
import { formatPrice } from "@/lib/format";
import type { Course, Homepage } from "@/types/content";

/** Courses of several sessions. For use on black. */
export function CourseList({
  content,
  courses,
  whatsapp,
  headingLevel: Heading = "h3",
}: {
  content: Pick<Homepage["packages"], "coursesHeading" | "coursesText">;
  courses: Course[];
  whatsapp: string;
  headingLevel?: "h2" | "h3";
}) {
  if (courses.length === 0) return null;
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
      <div>
        <Heading className="text-[2.125rem] leading-tight">{content.coursesHeading}</Heading>
        <p className="mt-3 max-w-[36ch] text-sand">{content.coursesText}</p>
      </div>
      <ul className="border-t border-champagne/30">
        {courses.map((c) => (
          <li key={c.slug} className="border-b border-champagne/30">
            <a
              href={whatsappUrl(whatsapp, treatmentMessage(`${c.name}, ${c.sessions} sessions of ${c.minutes} minutes`))}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 py-4 sm:grid-cols-[1.1fr_1fr_6rem_auto]"
            >
              <span className="text-lg transition-colors group-hover:text-gold">{c.name}</span>
              <span className="order-3 text-champagne sm:order-none">{c.sessions} sessions of {c.minutes} min</span>
              <span className="text-right font-medium tabular-nums">{formatPrice(c.price)}</span>
              <span className="order-4 text-right text-champagne underline decoration-1 underline-offset-4 group-hover:text-gold sm:order-none">
                Book<span className="sr-only"> {c.name} sessions on WhatsApp</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
