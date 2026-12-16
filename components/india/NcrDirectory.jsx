import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cities } from "@/data/indiaPage";
import Heading from "./Heading";

export default function NcrDirectory() {
  return (
    <section className="bg-soft py-14 lg:py-20">
      <div className="section-pad">
        <Heading title={cities.title} paragraphs={cities.paragraphs} />

        <div className="mt-10 border-t-4 border-navy">
          {cities.items.map((c) => (
            <article key={c.city} className="group grid gap-3 border-b border-navy/15 py-8 lg:grid-cols-[1fr_1.6fr] lg:gap-12">
              <p aria-hidden="true" className="text-[clamp(40px,6.5vw,92px)] font-extrabold leading-none tracking-tighter text-navy/15 transition-colors group-hover:text-brand">
                {c.city}
              </p>
              <div>
                <h3 className="text-xl font-extrabold sm:text-2xl">{c.title}</h3>
                {c.text.map((p) => (
                  <p key={p} className="mt-3 max-w-3xl text-[15px] leading-relaxed text-navy/75">{p}</p>
                ))}
                {c.href ? (
                  <Link href={c.href} className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold hover:text-brand">
                    Retail display racks in {c.city} <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                ) : (
                  <a href="#contact" className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold hover:text-brand">
                    Contact us <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
