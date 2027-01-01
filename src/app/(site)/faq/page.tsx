import { BookingSection } from "@/components/page/booking-section";
import { PageHeader } from "@/components/page/page-header";
import { JsonLd } from "@/components/seo/json-ld";
import { RichText } from "@/components/ui/rich-text";
import { getFaqs, getPage } from "@/lib/data";
import { fixedPageMetadata } from "@/lib/page-meta";
import { faqData } from "@/lib/structured-data";

export const generateMetadata = () => fixedPageMetadata("faq");

export default async function FaqPage() {
  const [page, faqs] = await Promise.all([getPage("faq"), getFaqs()]);
  const topics = [...new Set(faqs.map((f) => f.topic))];
  return (
    <main id="main">
      <PageHeader trail={[{ label: "Questions", href: "/faq/" }]} heading={page.heading} intro={page.intro} />
      <div className="wrap pb-section">
        {topics.map((topic) => (
          <section key={topic} className="grid gap-x-16 gap-y-4 border-t border-stone py-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:py-14">
            <h2 className="text-item text-bronze">{topic}</h2>
            <div className="grid gap-10">
              {faqs.filter((f) => f.topic === topic).map((f) => (
                <div key={f.question}>
                  <h3 className="text-[1.875rem] leading-tight">{f.question}</h3>
                  <RichText value={f.answer} className="mt-3" />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
      <JsonLd data={faqData(faqs)} />
      <BookingSection />
    </main>
  );
}
