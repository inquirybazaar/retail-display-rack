import BgHeader from "@/components/BgHeader";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata = {
  title: "Retail Display Rack Gallery | Arya Insulation, New Delhi",
  description: "View retail display rack photos from Arya Insulation. Explore shelving ideas for supermarkets, shops and showrooms, and discuss your store requirements.",
  keywords: "retail display rack gallery",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Retail Display Rack Gallery | Arya Insulation, New Delhi",
    description: "View retail display rack photos from Arya Insulation. Explore shelving ideas for supermarkets, shops and showrooms, and discuss your store requirements.",
    url: "/gallery",
    siteName: "Arya Insulation",
    type: "website",
    images: [{ url: "/products_banner_.webp", alt: "Range of steel retail display racks for different shop categories" }],
  },
  twitter: { card: "summary_large_image" },
};

export const revalidate = 60;

export default function Gallery() {
  return (
    <main>
      <BgHeader
        title="Retail Display Rack Gallery"
        eyebrow="Our Journey"
        accent="#f9c32f"
        text="A closer look at the racks we build and the spaces we transform"
        backgroundImage="/products_banner_.webp"
      />
      <GalleryGrid />
    </main>
  );
}