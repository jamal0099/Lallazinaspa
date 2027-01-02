import { WhatsappIcon } from "@/components/brand/social-icons";
import { ContactForm } from "@/components/contact/contact-form";
import { FindUs } from "@/components/home/find-us";
import { BookingSection } from "@/components/page/booking-section";
import { PageHeader } from "@/components/page/page-header";
import { ButtonLink } from "@/components/ui/button";
import { GENERAL_ENQUIRY, whatsappUrl } from "@/lib/booking";
import { getHomepage, getPage, getSettings } from "@/lib/data";
import { fixedPageMetadata } from "@/lib/page-meta";

export const generateMetadata = () => fixedPageMetadata("contact");

/** Without an email service the form could not deliver, so it is not shown. */
const canSendEmail = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL);

export default async function ContactPage() {
  const [page, home, settings] = await Promise.all([getPage("contact"), getHomepage(), getSettings()]);
  const phone = settings.phones[0];
  return (
    <main id="main">
      <PageHeader trail={[{ label: "Contact", href: "/contact/" }]} heading={page.heading} intro={page.intro}>
        <div className="mt-8 flex flex-wrap items-center gap-x-9 gap-y-4">
          <ButtonLink href={whatsappUrl(settings.whatsapp, GENERAL_ENQUIRY)}>
            <WhatsappIcon className="size-5" />
            Write on WhatsApp
          </ButtonLink>
          <ButtonLink href={`tel:${phone.tel}`} variant="quiet">Call {phone.display}</ButtonLink>
        </div>
      </PageHeader>
      <FindUs content={home.location} settings={settings} />
      {canSendEmail && (
        <section className="bg-sand">
          <div className="wrap grid gap-x-16 gap-y-8 py-section lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div>
              <h2 className="text-title">Send a message</h2>
              <p className="mt-5 max-w-[36ch] text-lead text-ink-soft">
                For questions, gifts and group visits. We answer during opening hours.
              </p>
            </div>
            <ContactForm />
          </div>
        </section>
      )}
      <BookingSection />
    </main>
  );
}
