import QuoteButton from "@/components/QuoteButton";
import { ArrowRight } from "lucide-react";
import { reviews } from "@/data/indiaPage";
import Heading from "./Heading";

// Sits above the shared <Testimonials /> slider
export default function ReviewsIntro() {
  return (
    <section className="bg-soft pt-14 lg:pt-20 pb-6 lg:pb-10">
      <div className="section-pad flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
        <div className="max-w-3xl">
          <Heading title={reviews.title} paragraphs={reviews.paragraphs} />
        </div>
        <QuoteButton className="btn-orange shrink-0 !py-3">
          Get a Quote <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </QuoteButton>
      </div>
    </section>
  );
}