import ContactSection from "@/components/ContactSection";
import Stats from "@/components/delhi/Stats";
import FAQ from "@/components/FAQ";
import Testimonials from "@/components/Testimonials";
import CategoryIndex from "@/components/india/CategoryIndex";
import ClosingPitch from "@/components/india/ClosingPitch";
import NcrDirectory from "@/components/india/NcrDirectory";
import Pegboard from "@/components/india/Pegboard";
import ProcessZigzag from "@/components/india/ProcessZigzag";
import QuoteChecklist from "@/components/india/QuoteChecklist";
import RangeViewer from "@/components/india/RangeViewer";
import ReviewsIntro from "@/components/india/ReviewsIntro";
import ShelfHero from "@/components/india/ShelfHero";
import StoreSwitcher from "@/components/india/StoreSwitcher";
import WhyMosaic from "@/components/india/WhyMosaic";
import { faqs, faqTitle, stats } from "@/data/indiaPage";

const title = "Display Steel Rack Manufacturer in India | Arya Insulation";
const description = "Arya Insulation manufactures display steel racks for supermarkets, retail stores and showrooms. Explore custom racks with pan-India delivery.";
const url = "https://retaildisplayracks.in/display-steel-rack-manufacturer-india/";

export const metadata = {
  title,
  description,
  keywords: ["Display Steel Rack Manufacturer", "Display Rack Manufacturer in India"],
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "Arya Insulation", type: "website", images: ["/products_banner_.webp"] },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return (
    <main>
      <ShelfHero />
      <RangeViewer />
      <Pegboard />
      <Stats items={stats} />
      <CategoryIndex />
      <WhyMosaic />
      <StoreSwitcher />
      <QuoteChecklist />
      <ProcessZigzag />
      <NcrDirectory />
      <ReviewsIntro />
      <Testimonials hideHeading />
      <FAQ items={faqs} title={faqTitle} intro="" />
      <ClosingPitch />
      <ContactSection />
    </main>
  );
}
