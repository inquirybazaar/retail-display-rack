import CTABanner from "@/components/CTABanner";
import BgHeader from "@/components/BgHeader";
import ContactSection from "@/components/ContactSection";
import Map from "@/components/Map";


export const metadata = {
  title: "Display Rack Price & Quote | Arya Insulation, New Delhi",
  description: "Contact Arya Insulation in Delhi for display steel rack prices and a quote. Call or WhatsApp +91 85879 01795 to share your store and product requirements.",
  keywords: "display rack price and quote",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Display Rack Price & Quote | Arya Insulation, New Delhi",
    description: "Contact Arya Insulation in Delhi for display steel rack prices and a quote. Call or WhatsApp +91 85879 01795 to share your store and product requirements.",
    url: "/contact",
    siteName: "Arya Insulation",
    type: "website",
    images: [{ url: "/products_banner_.webp", alt: "Range of steel retail display racks for different shop categories" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function Contact() {
  return (
    <main>
 <BgHeader
  title="Contact Arya Insulation"
  eyebrow="Know more about us"
  accent="#f97316"
  text="Display racks, counters, trolleys and baskets built for supermarkets, garment stores and retail shops. Pick a category or scroll through everything."
  backgroundImage="/products_banner_.webp"
  breadcrumbs={[
    { label: "Home", href: "/" },
    { label: "Contact" },     
  ]}
/>
  <ContactSection/>
  <Map/>
      <CTABanner/>
    </main>
  );
}
