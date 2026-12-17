import India from "./India";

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
    <>
   <India/>
    </>
  );
}
