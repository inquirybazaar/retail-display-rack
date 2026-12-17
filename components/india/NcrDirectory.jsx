
import QuoteButton from "@/components/QuoteButton";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cities } from "@/data/indiaPage";
import Heading from "./Heading";

export default function NcrDirectory() {
  return (
    <section className="bg-soft py-14 lg:py-20">
      <div className="section-pad">

        {/* HEADING + QUOTE BUTTON */}
        <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
          <div className="max-w-5xl">
            <Heading
              title={cities.title}
              paragraphs={cities.paragraphs}
            />
          </div>

          <div className="flex justify-start lg:justify-end">
            <QuoteButton />
          </div>
        </div>

        {/* CITY DIRECTORY */}
        <div className="mt-10 border-t-4 border-navy">
          {cities.items.map((c) => (
            <Link
              key={c.city}
              href={c.href || "#contact"}
              className="group block border-b border-navy/15 outline-none transition-colors duration-300 hover:bg-white/70 focus-visible:bg-white/70 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand"
            >
              <article className="grid gap-3 py-8 lg:grid-cols-[1fr_1.6fr] lg:gap-12">
                <p
                  aria-hidden="true"
                  className="text-[clamp(40px,6.5vw,92px)] font-extrabold leading-none tracking-tighter text-navy/15 transition-colors duration-300 group-hover:text-brand"
                >
                  {c.city}
                </p>

                <div>
                  <h3 className="text-xl font-extrabold transition-colors group-hover:text-brand sm:text-2xl">
                    {c.title}
                  </h3>

                  {c.text.map((p) => (
                    <p
                      key={p}
                      className="mt-3 max-w-3xl text-[15px] leading-relaxed text-navy/75"
                    >
                      {p}
                    </p>
                  ))}

                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-navy transition-colors group-hover:text-brand">
                    {c.href
                      ? `Retail display racks in ${c.city}`
                      : "Contact us"}

                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
