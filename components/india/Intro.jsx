import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { hero } from "@/data/indiaPage";


export default function Intro() {
  const [lead, ...rest] = hero.paragraphs;

  return (
    <section className="bg-white py-12 lg:py-20">
      <div className="section-pad">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Lead statement and experience */}
          <div className="lg:col-span-7">
            <p className="border-l-4 border-orange-500 pl-5 text-[20px] font-semibold leading-relaxed text-navy sm:pl-7 sm:text-[25px]">
              {lead}
            </p>

           
          </div>

          {/* Details and product range */}
          <div className="lg:col-span-5">
            {rest.map((p) => (
              <p key={p} className="mb-4 text-[16px] leading-relaxed text-navy/80">
                {p}
              </p>
            ))}

        
          </div>
        </div>

        {/* Call to action */}
        <div className="mt-12 flex flex-col gap-6 rounded-2xl bg-navy p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-2xl text-[17px] font-semibold leading-relaxed text-white sm:text-[19px]">
            {hero.cta}
          </p>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <a href="#contact" className="btn-orange justify-center !py-3">
              Get a Quote <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <Link
              href="/products"
              className="inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-navy"
            >
              Explore Products
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}