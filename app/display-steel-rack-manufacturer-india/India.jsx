import CityHeader from "@/components/CityHeader";
import ContactSection from "@/components/ContactSection";
import Stats from "@/components/delhi/Stats";
import FAQ from "@/components/FAQ";
import Testimonials from "@/components/Testimonials";
import CategoryIndex from "@/components/india/CategoryIndex";
import ClosingPitch from "@/components/india/ClosingPitch";
import NcrDirectory from "@/components/india/NcrDirectory";
import Intro from "@/components/india/Intro";
import ManufacturingUnit from "@/components/india/ManufacturingUnit";
import ProcessZigzag from "@/components/india/ProcessZigzag";
import QuoteChecklist from "@/components/india/QuoteChecklist";
import RangeViewer from "@/components/india/RangeViewer";
import ReviewsIntro from "@/components/india/ReviewsIntro";
import StoreSwitcher from "@/components/india/StoreSwitcher";
import WhyMosaic from "@/components/india/WhyMosaic";
import { faqs, faqTitle, hero, stats } from "@/data/indiaPage";
import React from 'react'
import TrustStats from "@/components/noida/TrustStats";

export default function India() {
  return (
    <>
   <CityHeader
        title={hero.title}
        text={hero.tagline}
        textAs="h2"
        wrapTitle
        accent="#f97316"
        backgroundImage="/products_banner_.webp"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: hero.title, href: "/display-steel-rack-manufacturer-india" },
        ]}
      />
      <Intro />
      <RangeViewer />
      <ManufacturingUnit />
      <TrustStats />
      <CategoryIndex />
      <WhyMosaic />
      <StoreSwitcher />
      <QuoteChecklist />
      <ProcessZigzag />
      <NcrDirectory />
      <ReviewsIntro />
      <Testimonials hideHeading />
      <FAQ items={faqs} title={faqTitle} intro="" />
      <ClosingPitch />
      <ContactSection />
    </>
  )
}
