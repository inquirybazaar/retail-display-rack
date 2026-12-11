import Map from "@/components/Map"
import BlogPage from "@/components/BlogPage"
import BgHeader from "@/components/BgHeader"

export const metadata = {
  title: "Retail Display Rack Guides & Tips | Arya Insulation",
  description: "Read display rack guides on design, shelf planning and retail store layouts. Explore practical advice from Arya Insulation for shop owners and buyers.",
  keywords: "display rack guides",
  alternates: { canonical: "/blogs" },
  openGraph: {
    title: "Retail Display Rack Guides & Tips | Arya Insulation",
    description: "Read display rack guides on design, shelf planning and retail store layouts. Explore practical advice from Arya Insulation for shop owners and buyers.",
    url: "/blogs",
    siteName: "Arya Insulation",
    type: "website",
    images: [{ url: "/products_banner_.webp", alt: "Range of steel retail display racks for different shop categories" }],
  },
  twitter: { card: "summary_large_image" },
};

export const revalidate = 60

export default function Blogs() {
  return (
    <main>
     <BgHeader
          title="Retail Display Rack Guides and Store Tips"
          eyebrow="Latest Blogs"
        accent="#f9c32f"
          text="Insights That Shape Smarter, Better and Efficient Construction"
          backgroundImage="/products_banner_.webp"
        />
      <BlogPage/>

     
    </main>
  )
}