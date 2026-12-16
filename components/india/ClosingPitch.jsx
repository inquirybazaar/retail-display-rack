import { ArrowDown, Phone } from "lucide-react";
import { closing } from "@/data/indiaPage";

export default function ClosingPitch() {
  const [question, ...rest] = closing.paragraphs;

  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="section-pad">
        <div className="grid overflow-hidden rounded-[32px] bg-navy lg:grid-cols-[1.6fr_1fr]">
          {/* Message */}
          <div className="p-7 sm:p-10 lg:p-14">
            <p className="text-[17px] font-bold text-orange-400 sm:text-[20px]">{question}</p>
            <h2 className="mt-4 text-balance text-[clamp(28px,3.6vw,48px)] font-extrabold leading-[1.12] tracking-tight text-white">
              {closing.title}
            </h2>
            {rest.map((p) => (
              <p key={p} className="mt-5 max-w-2xl text-[16px] leading-relaxed text-white/80">
                {p}
              </p>
            ))}
          </div>

          {/* Contact actions */}
          <div className="relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-black/20 from-35% to-orange-600 p-8 text-center sm:p-10">
            {/* soft rings behind the phone icon */}
            <span aria-hidden="true" className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[36px] border-white/10" />
            <span aria-hidden="true" className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full border-[36px] border-black/10" />

            <div className="relative flex w-full max-w-xs flex-col items-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-orange-600 text-white ring-8 ring-white/10">
                <Phone aria-hidden="true" className="h-7 w-7" />
              </span>
              <p className="mt-6 text-[15px] font-bold text-white/80">Call us</p>
              <a href="tel:+918587901795" className="mt-1 text-[clamp(26px,2.4vw,34px)] font-extrabold text-white hover:text-orange-200">
                +91 8587901795
              </a>
              <a href="#contact" className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-bold text-black transition-colors hover:bg-orange-100">
                Send Your Enquiry <ArrowDown aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}