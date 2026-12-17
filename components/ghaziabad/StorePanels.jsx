"use client";
import QuoteButton from "@/components/QuoteButton";

import { useState } from "react";
import { ghaziabad } from "@/data/ghaziabadContent";

const d = ghaziabad.stores;

export default function StorePanels() {
  const [on, setOn] = useState(0);

  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="section-pad">
        <div className="max-w-[62ch]">
          <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-tight tracking-tight text-navy">{d.title}</h2>
          <p className="mt-4 leading-relaxed text-gray-600">{d.lead}</p>
        </div>

        {/* Phones and tablets: every store open, stacked */}
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:hidden">
          {d.items.map(([name, text, src]) => (
            <li key={name} className="overflow-hidden rounded-3xl bg-white text-white">
              <img src={src} alt={name} loading="lazy" className="h-48 w-full object-cover" />
              <div className="p-5">
                <h3 className="text-lg font-extrabold leading-snug">{name}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-white/80">{text}</p>
              </div>
            </li>
          ))}
        </ul>

        {/* Desktop: panels open on hover, focus or click */}
        <ul className="mt-10 hidden h-[480px] gap-3 lg:flex">
          {d.items.map(([name, text, src], i) => {
            const open = on === i;
            return (
              <li key={name} className={`min-w-0 transition-[flex-grow] duration-500 ease-out motion-reduce:transition-none ${open ? "flex-[5]" : "flex-[1]"}`}>
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOn(i)}
                  onMouseEnter={() => setOn(i)}
                  onFocus={() => setOn(i)}
                  className="relative block h-full w-full overflow-hidden rounded-3xl border border-white/20 bg-white/30 text-left shadow-xl backdrop-blur-2xl transition-all duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <img
                    src={src}
                    alt=""
                    loading="lazy"
                    className={`absolute inset-0 h-full w-full object-cover transition duration-500 ${open ? "scale-100 opacity-100" : "scale-110 opacity-50"}`}
                  />
                  <span aria-hidden="true" className={`absolute inset-0 bg-gradient-to-t from-navy-900 via-navy/50 to-transparent transition-opacity duration-500 ${open ? "opacity-95" : "opacity-80"}`} />

                  {/* Collapsed label, read bottom to top */}
                  <span
                    className={`absolute bottom-5 left-1/2 -translate-x-1/2 text-[15px] font-bold text-white transition-opacity duration-300 [writing-mode:vertical-rl] [transform:translateX(-50%)_rotate(180deg)] ${
                      open ? "opacity-0" : "opacity-100"
                    }`}
                  >
                    {name}
                  </span>

                  {/* Open panel copy */}
                  <span className={`absolute inset-x-0 bottom-0 block p-7 transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}>
                    <span className="mb-3 block h-1 w-12 rounded bg-brand" />
                    <span className="block text-2xl font-extrabold leading-tight text-white">{name}</span>
                    <span className="mt-3 block max-w-[46ch] text-[15px] leading-relaxed text-white/85">{text}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      <div className="mt-10 flex justify-center">
<QuoteButton />
</div>
</div>
    </section>
  );
}
