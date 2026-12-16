"use client";

import { useState } from "react";
import { solutions } from "@/data/indiaPage";
import Heading from "./Heading";

export default function StoreSwitcher() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="section-pad">
        <Heading title={solutions.title} paragraphs={solutions.paragraphs} center />

        <div role="group" aria-label="Choose a store type" className="mt-10 flex flex-wrap justify-center gap-2.5">
          {solutions.items.map((s, i) => (
            <button
              key={s.name}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={`rounded-full border-2 px-5 py-2.5 text-sm font-bold transition-colors ${i === active ? "border-navy bg-navy text-white" : "border-navy/15 hover:border-brand"}`}
            >
              {s.name}
            </button>
          ))}
        </div>

        {/* every panel stays in the HTML so search engines can read it */}
        {solutions.items.map((s, i) => (
          <div key={s.name} hidden={i !== active} className="mx-auto mt-8 max-w-5xl">
            <div className="grid overflow-hidden rounded-[32px] bg-soft md:grid-cols-2">
              <img src={s.image} alt={s.name} loading="lazy" className="h-64 w-full bg-white object-contain p-4 md:h-80" />
              <div className="flex flex-col justify-center gap-4 p-8 lg:p-12">
                <h3 className="text-2xl font-extrabold leading-tight lg:text-3xl">{s.name}</h3>
                <p className="text-[16px] leading-relaxed text-navy/80">{s.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
