import CityHeader from '@/components/CityHeader'
import Reviews from '@/components/CityPageReviews'
import { cityReviews } from '@/data/cityReviews'
import Hero from '@/components/gurgaon/Hero'
import Showcase from '@/components/gurgaon/Showcase'
import Pillars from '@/components/gurgaon/Pillars'
import CategoryAccordion from '@/components/gurgaon/CategoryAccordion'
import WhyColumns from '@/components/gurgaon/WhyColumns'
import StoreZigzag from '@/components/gurgaon/StoreZigzag'
import StepTabs from '@/components/gurgaon/StepTabs'
import AreaCloud from '@/components/gurgaon/AreaCloud'
import ActionBand from '@/components/gurgaon/ActionBand'
import FAQ from '@/components/FAQ'
import TrustStats from '@/components/noida/TrustStats'

const faqs = [
  [
    "Who supplies display steel racks in Gurgaon?",
    "Arya Insulation is a Delhi-based manufacturer supplying steel display racks to Gurgaon for supermarkets, grocery stores, garment shops, pharmacies, showrooms and other retail businesses."
  ],
  [
    "What types of display steel racks are available for Gurgaon stores?",
    "We manufacture supermarket racks, gondola racks, grocery racks, vegetable display racks, garment racks, pharmacy racks, shoe racks, mobile display racks, wall-mounted racks and other retail display solutions."
  ],
  [
    "Can I order customised display racks for my shop in Gurgaon?",
    "Yes. Rack dimensions, shelf counts, configurations and finishes can be discussed according to your store layout, product type and display requirements."
  ],
  [
    "What is the price of display steel racks in Gurgaon?",
    "Prices depend on rack dimensions, material, design, shelf count and order quantity. Selected supermarket display rack prices in our catalogue start from ₹7,500. Contact us for an updated quotation and delivery cost."
  ],
  [
    "How much time does it take to manufacture and deliver display racks to Gurgaon?",
    "The typical delivery time listed by Arya Insulation is around 7–10 days. The actual timeline depends on the product, quantity, customisation and delivery arrangements."
  ],
  [
    "Do you supply display racks outside Gurgaon?",
    "Yes. Arya Insulation supplies display rack solutions across India. Contact our team to discuss your location, order requirements and delivery arrangements."
  ],
  [
    "How can I get a quotation for display steel racks?",
    "You can call or WhatsApp us at +91 8587901795 or email aryaindustry36@gmail.com. Share your rack type, dimensions, shelf requirements and quantity to receive a quotation."
  ]
].map(([question, answer]) => ({ question, answer }));

export default function Gurgaon() {
  return (
    <>
      <CityHeader
        title="Display Steel Rack Manufacturer in Gurgaon"
        eyebrow=""
        accent="#f97316"
        text="Customised. Durable. Made for Retail Stores."
        backgroundImage="/products_banner_.webp"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Display Steel Rack Manufacturer in Gurgaon", href: "/display-steel-rack-manufacturer-in-gurgaon" },
        ]}
      />
      <Hero />
      <TrustStats />
      <Showcase />
      <Pillars />
      <CategoryAccordion />
      <WhyColumns />
      <StoreZigzag />
      <StepTabs />
      <AreaCloud />
      <Reviews id="gurgaon-reviews" {...cityReviews.gurgaon} />
     <FAQ showQuote items={faqs} title={"Frequently Asked Questions About Display Steel Racks"} intro="" />
      <ActionBand />
    </>
  )
}
