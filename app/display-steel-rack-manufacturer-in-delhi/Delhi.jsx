import CityHeader from '@/components/CityHeader'
import FAQ from "@/components/FAQ";
import HeroLeadForm from '@/components/delhi/HeroLeadForm'
import Reviews from '@/components/CityPageReviews'
import { cityReviews } from '@/data/cityReviews'
import Stats from '@/components/delhi/Stats'
import ShelfRange from '@/components/delhi/ShelfRange'
import FactoryPlate from '@/components/delhi/FactoryPlate'
import AisleSigns from '@/components/delhi/AisleSigns'
import WhyShelves from '@/components/delhi/WhyShelves'
import StoreSelector from '@/components/delhi/StoreSelector'
import StackedSteps from '@/components/delhi/StackedSteps'
import AreaBoard from '@/components/delhi/AreaBoard'
import TagCta from '@/components/delhi/TagCta'

const stats = [
  { text: "2011", label: "Manufacturing since" },
  { text: "10", label: "Rack categories" },
  { text: "4", label: "Steps from enquiry to delivery" },
  { text: "7–10", label: "Days typical delivery" },
]
const faqs = [
  [
    "Who is a display steel rack manufacturer in Delhi?",
    "Arya Insulation is a Delhi-based manufacturer of steel display racks for supermarkets, grocery stores, garment shops, pharmacies, showrooms and other retail businesses."
  ],
  [
    "What types of steel display racks do you manufacture?",
    "We manufacture supermarket racks, gondola racks, grocery racks, vegetable display racks, garment racks, pharmacy racks, shoe racks, mobile display racks, wall-mounted racks and other retail display solutions."
  ],
  [
    "Can I get customised display steel racks for my shop in Delhi?",
    "Yes. Rack dimensions, shelf counts, configurations and finishes can be discussed according to your store layout, product type and display requirements."
  ],
  [
    "What is the price of display steel racks in Delhi?",
    "The price depends on rack dimensions, material, design, shelf count and order quantity. Our listed product prices start from ₹7,500 for selected supermarket display racks. Contact us for an updated quotation."
  ],
  [
    "How much time does it take to manufacture and deliver display racks?",
    "The typical delivery time listed by Arya Insulation is around 7–10 days. The actual timeline depends on the product, quantity, customisation and delivery location."
  ],
  [
    "Do you supply display racks outside Delhi?",
    "Yes. Arya Insulation supplies display rack solutions across India. Contact our team to discuss your location, order requirements and delivery arrangements."
  ],
  [
    "How can I get a quotation for display steel racks?",
    "You can call or WhatsApp us at +91 8587901795 or email aryaindustry36@gmail.com. Share your rack type, dimensions, shelf requirements and quantity to receive a quotation."
  ]
].map(([question, answer]) => ({ question, answer }));

export default function Delhi() {
  return (
    <>
      <CityHeader
        title="Display Steel Rack Manufacturer in Delhi"
        eyebrow=""
        accent="#f97316"
        text="Customised. Durable. Made for Retail Stores."
        backgroundImage="/products_banner_.webp"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Display Steel Rack Manufacturer in Delhi", href: "/display-steel-rack-manufacturer-in-delhi" },
        ]}
      />
      <HeroLeadForm />
      <Stats items={stats} />
      <ShelfRange />
      <FactoryPlate />
      <AisleSigns />
      <WhyShelves />
      <StoreSelector />
      <StackedSteps />
      <AreaBoard />
      <Reviews id="delhi-reviews" {...cityReviews.delhi} />
       <FAQ items={faqs} title={"Frequently Asked Questions About Display Steel Racks"} intro="" />
      <TagCta />
    </>
  )
}
