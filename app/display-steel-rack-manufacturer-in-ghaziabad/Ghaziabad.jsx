import CityHeader from '@/components/CityHeader'
import Hero from '@/components/noida/Hero'
import TrustStats from '@/components/noida/TrustStats'
import Reviews from '@/components/CityPageReviews'
import FAQ from '@/components/FAQ'
import { cityReviews } from '@/data/cityReviews'
import { ghaziabad, ghaziabadFaqs } from '@/data/ghaziabadContent'
import FeaturedBento from '@/components/ghaziabad/FeaturedBento'
import FactorySheet from '@/components/ghaziabad/FactorySheet'
import CategoryMasonry from '@/components/ghaziabad/CategoryMasonry'
import WhyStaircase from '@/components/ghaziabad/WhyStaircase'
import StorePanels from '@/components/ghaziabad/StorePanels'
import PipelineSteps from '@/components/ghaziabad/PipelineSteps'
import AreaLedger from '@/components/ghaziabad/AreaLedger'
import ContactTiles from '@/components/ghaziabad/ContactTiles'

export default function Ghaziabad() {
  return (
    <>
      <CityHeader
        title="Display Steel Rack Manufacturer in Ghaziabad"
        eyebrow=""
        accent="#f97316"
        text="Customised. Durable. Made for Retail Stores."
        backgroundImage="/products_banner_.webp"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Display Steel Rack Manufacturer in Ghaziabad", href: "/display-steel-rack-manufacturer-in-ghaziabad" },
        ]}
      />
      <Hero
        city="Ghaziabad"
        intro={ghaziabad.hero.intro}
        anchorId="ghaziabad-quote"
        areaPlaceholder="e.g. Indirapuram"
      />
      <TrustStats />
      <FeaturedBento />
      <FactorySheet />
      <CategoryMasonry />
      <WhyStaircase />
      <StorePanels />
      <PipelineSteps />
      <AreaLedger />
      <Reviews id="ghaziabad-reviews" {...cityReviews.ghaziabad} />
      <FAQ showQuote items={ghaziabadFaqs} title={"Frequently Asked Questions"} intro="" />
      <ContactTiles />
    </>
  )
}
