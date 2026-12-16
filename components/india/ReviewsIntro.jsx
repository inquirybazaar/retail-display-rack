import { reviews } from "@/data/indiaPage";
import Heading from "./Heading";

// Sits above the shared <Testimonials /> slider
export default function ReviewsIntro() {
  return (
    <section className="bg-soft pt-14 lg:pt-20">
      <div className="section-pad">
        <Heading title={reviews.title} paragraphs={reviews.paragraphs} center />
      </div>
    </section>
  );
}
