import { GalleryWall } from "@/components/gallery/gallery-wall";
import { BookingSection } from "@/components/page/booking-section";
import { PageHeader } from "@/components/page/page-header";
import { getGallery, getPage } from "@/lib/data";
import { fixedPageMetadata } from "@/lib/page-meta";

export const generateMetadata = () => fixedPageMetadata("gallery");

export default async function GalleryPage() {
  const [page, images] = await Promise.all([getPage("gallery"), getGallery()]);
  return (
    <main id="main">
      <PageHeader trail={[{ label: "Gallery", href: "/gallery/" }]} heading={page.heading} intro={page.intro} />
      <div className="wrap pb-section">
        <GalleryWall images={images} />
      </div>
      <BookingSection />
    </main>
  );
}
