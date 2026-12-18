import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import SiteChrome from "@/components/SiteChrome";
import MobileBottomBar from "@/components/MobileBottomBar";

const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://retaildisplayracks.in/#organization",
      name: "Arya Insulation Pvt. Ltd.",
      url: "https://retaildisplayracks.in/",
      description:
        "Arya Insulation provides retail display racks, shop display racks, supermarket racks and retail shelving solutions.",
      brand: {
        "@type": "Brand",
        name: "Arya Insulation",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://retaildisplayracks.in/#website",
      url: "https://retaildisplayracks.in/",
      name: "Arya Insulation",
      publisher: {
        "@id": "https://retaildisplayracks.in/#organization",
      },
      inLanguage: "en-IN",
    },
  ],
};

export const metadata = {
  title: "Arya Display Rack | Supermarket Display Racks & Shopping Trolley Manufacturer, New Delhi",
  description: "Welcome to ARYA",
  metadataBase: new URL("https://retaildisplayracks.in"),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="msvalidate.01" content="DB3829972735DE1EA5568FF85AED8B4E" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }}
        />
      </head>
      <body>
        <SiteChrome
          header={
            <>
              <Navbar />
              <FloatingContact />
              <MobileBottomBar />
            </>
          }
          footer={<Footer />}
        >
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}