import Hero from "@/components/Hero";
import Products from "@/components/Products";
import WhyChooseUs from "@/components/WhyChooseUs";
import Process from "@/components/Process";
import FAQ from "@/components/FAQ";
import Testimonials from "@/components/Testimonials";
import Industries from "@/components/Industries";
import ProductCatalog from "@/components/ProductCatalog";
import CTABanner from "@/components/CTABanner";
import VideoShorts from "@/components/VideoShorts";
import AboutUs from "@/components/AboutUs";
import DelhiRackPriceSection from "@/components/DelhiRackPriceSection";

export const metadata = {
  title: "Display Steel Rack Manufacturer in India | Arya Insulation",
  description: "Find display steel racks for grocery, supermarket, medical, garment and mobile shops. Arya Insulation makes in Delhi and supplies retailers across India.",
  keywords: "display steel rack manufacturer",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Display Steel Rack Manufacturer in India | Arya Insulation",
    description: "Find display steel racks for grocery, supermarket, medical, garment and mobile shops. Arya Insulation makes in Delhi and supplies retailers across India.",
    url: "/",
    siteName: "Arya Insulation",
    type: "website",
    images: [{ url: "/products_banner_.webp", alt: "Range of steel retail display racks for different shop categories" }],
  },
  twitter: { card: "summary_large_image" },
};

const homePageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://retaildisplayracks.in/#webpage",
  url: "https://retaildisplayracks.in/",
  name: "Arya Insulation - Retail Display Racks",
  isPartOf: {
    "@id": "https://retaildisplayracks.in/#website",
  },
  about: {
    "@id": "https://retaildisplayracks.in/#organization",
  },
  inLanguage: "en-IN",
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homePageSchema) }}
      />
      <Hero />
      <Products />
      <AboutUs/>
      <ProductCatalog />
      <WhyChooseUs />
      <VideoShorts/>
      <Testimonials/>
      <Industries/>
      <DelhiRackPriceSection/>
      <Process /> 
      <FAQ />
      <CTABanner/>
    </main>
  );
}
