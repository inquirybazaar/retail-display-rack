import { ArrowDown, Phone } from "lucide-react";
import { closing } from "@/data/indiaPage";

export default function ClosingPitch() {
  const [question, ...rest] = closing.paragraphs;

  return (
    <section className="bg-white py-14 text-center lg:py-20">
      <div className="section-pad">
        <div className="mx-auto max-w-4xl">
          <p className="text-[18px] font-bold text-brand sm:text-[22px]">{question}</p>
          <h2 className="mt-4 text-balance text-[clamp(30px,4.6vw,60px)] font-extrabold leading-[1.08] tracking-tight">{closing.title}</h2>
          {rest.map((p) => (
            <p key={p} className="mx-auto mt-5 max-w-3xl text-[16px] leading-relaxed text-navy/80">{p}</p>
          ))}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#contact" className="btn-orange">Send Your Enquiry <ArrowDown aria-hidden="true" className="h-4 w-4" /></a>
            <a href="tel:+918587901795" className="btn-navy"><Phone aria-hidden="true" className="h-4 w-4" /> +91 8587901795</a>
          </div>
        </div>
      </div>
    </section>
  );
}
