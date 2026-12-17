import CityHeader from '@/components/CityHeader'
import Hero from '@/components/noida/Hero'
import TrustStats from '@/components/noida/TrustStats'
import RangeList from '@/components/noida/RangeList'
import Workshop from '@/components/noida/Workshop'
import CategoryIndex from '@/components/noida/CategoryIndex'
import WhyPanel from '@/components/noida/WhyPanel'
import StoreMosaic from '@/components/noida/StoreMosaic'
import StepRail from '@/components/noida/StepRail'
import SectorGrid from '@/components/noida/SectorGrid'
import Reviews from '@/components/CityPageReviews'
import { cityReviews } from '@/data/cityReviews'
import ContactSplit from '@/components/noida/ContactSplit'
import FAQ from '@/components/FAQ'

const faqs = [
  [
    "Who supplies display steel racks in Noida?",
    "Arya Insulation is a Delhi-based manufacturer supplying steel display racks to Noida for supermarkets, grocery stores, garment shops, pharmacies, showrooms and other retail businesses."
  ],
  [
    "What types of display steel racks are available for Noida stores?",
    "We manufacture supermarket racks, gondola racks, grocery racks, vegetable display racks, garment racks, pharmacy racks, shoe racks, mobile display racks, wall-mounted racks and other retail display solutions."
  ],
  [
    "Can I order customised display racks for my shop in Noida?",
    "Yes. Rack dimensions, shelf counts, configurations and finishes can be discussed according to your store layout, product type and display requirements."
  ],
  [
    "What is the price of display steel racks in Noida?",
    "Prices depend on rack dimensions, material, design, shelf count and order quantity. Selected supermarket display rack prices in our catalogue start from ₹7,500. Contact us for an updated quotation and delivery cost."
  ],
  [
    "How much time does it take to manufacture and deliver display racks to Noida?",
    "The typical delivery time listed by Arya Insulation is around 7–10 days. The actual timeline depends on the product, quantity, customisation and delivery arrangements."
  ],
  [
    "Do you supply display racks outside Noida?",
    "Yes. Arya Insulation supplies display rack solutions across India. Contact our team to discuss your location, order requirements and delivery arrangements."
  ],
  [
    "How can I get a quotation for display steel racks?",
    "You can call or WhatsApp us at +91 8587901795 or email aryaindustry36@gmail.com. Share your rack type, dimensions, shelf requirements and quantity to receive a quotation."
  ]
].map(([question, answer]) => ({ question, answer }));

export default function Noida() {
  return (
    <>
      <CityHeader
        title="Display Steel Rack Manufacturer in Noida"
        eyebrow=""
        accent="#f97316"
        text="Customised. Durable. Made for Retail Stores."
        backgroundImage="/products_banner_.webp"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Display Steel Rack Manufacturer in Noida", href: "/display-steel-rack-manufacturer-in-noida" },
        ]}
      />
      <Hero />
      <TrustStats />
      <RangeList />
      <Workshop />
      <CategoryIndex />
      <WhyPanel />
      <StoreMosaic />
      <StepRail />
      <SectorGrid />
      <Reviews id="noida-reviews" {...cityReviews.noida} />
      <FAQ showQuote items={faqs} title={"Frequently Asked Questions About Display Steel Racks"} intro="" />
      <ContactSplit />
    </>
  )
}
