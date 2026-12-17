"use client";
import QuoteButton from "@/components/QuoteButton";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Ruler } from "lucide-react";
import { range } from "@/data/indiaPage";
import Heading from "./Heading";

export default function RangeViewer() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="section-pad">
        {/* Same columns as the list and image below, so the edges line up */}
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-10">
          <div>
            <Heading title={range.title} paragraphs={range.paragraphs} />
          </div>

          <aside className="rounded-[32px] bg-navy p-8 text-white lg:p-10">
            <Ruler aria-hidden="true" className="h-8 w-8 text-brand" />
            <h3 className="mt-4 text-2xl font-extrabold leading-snug text-white">
              Need racks to fit your shop space?
            </h3>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/80">
              Tell us your space and the products you want to display, and ask for a customised quotation.
            </p>
            <QuoteButton className="btn-orange mt-6 !py-3">
              Get a Quote <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </QuoteButton>
          </aside>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <ul className="divide-y divide-navy/10 border-y border-navy/10">
            {range.items.map((item, i) => (
              <li
                key={item.slug}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`border-l-4 border-l-transparent py-6 pl-5 transition-colors ${i === active ? "lg:border-l-brand lg:bg-steel-100/50" : ""}`}
              >
                <h3 className="text-xl font-extrabold sm:text-2xl">
                  <Link href={`/${item.slug}`} className="inline-flex items-start gap-2 hover:text-brand">
                    {item.name}
                    <ArrowUpRight aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-brand" />
                  </Link>
                </h3>
                <p className="mt-2 max-w-xl pr-4 text-[15px] leading-relaxed text-navy/75">{item.text}</p>
                <img src={item.image} alt={item.name} loading="lazy" className="mx-auto mt-4 h-52 object-contain lg:hidden" />
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <div className="sticky top-28 rounded-[32px] bg-soft">
              <img src={range.items[active].image} alt="" className="aspect-square w-full rounded-2xl bg-white object-contain p-6" />
            </div>
          </div>
        </div>

        <p className="mt-8 text-[16px] font-bold">
          <Link href="/products" className="underline decoration-brand decoration-2 underline-offset-4 hover:text-brand">{range.cta}</Link>
        </p>
      </div>
    </section>
  );
}