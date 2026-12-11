import FAQ from "@/components/FAQ";
import CTABanner from "@/components/CTABanner";
import AboutUs from "@/components/AboutUs";
import BgHeader from "@/components/BgHeader";
import MissionVision from "@/components/Mission";
import WhyChooseUs from "@/components/WhyChooseUs";

export const metadata = {
  title: "Display Rack Manufacturer in Delhi | Arya Insulation",
  description: "Learn about Arya Insulation, a display steel rack manufacturer with a unit in Najafgarh, Delhi. Explore rack categories, manufacturing and supply details.",
  keywords: "display rack manufacturer in Delhi",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "Display Rack Manufacturer in Delhi | Arya Insulation",
    description: "Learn about Arya Insulation, a display steel rack manufacturer with a unit in Najafgarh, Delhi. Explore rack categories, manufacturing and supply details.",
    url: "/about",
    siteName: "Arya Insulation",
    type: "website",
    images: [{ url: "/products_banner_.webp", alt: "Range of steel retail display racks for different shop categories" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function About() {
  return (
    <main>
 <BgHeader
  title="About Arya Insulation"
  eyebrow="Know more about us"
  accent="#f97316"
  text="Display racks, counters, trolleys and baskets built for supermarkets, garment stores and retail shops. Pick a category or scroll through everything."
  backgroundImage="/products_banner_.webp"
  breadcrumbs={[
    { label: "Home", href: "/" },
    { label: "About" },     
  ]}
/>
      <AboutUs/>
      <MissionVision/>
      <WhyChooseUs/>
      <FAQ />
      <CTABanner/>
    </main>
  );
}
