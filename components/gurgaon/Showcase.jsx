"use client";
import QuoteButton from "@/components/QuoteButton";
import { useState } from "react";
import Link from "next/link";
import { gurgaon } from "@/data/gurgaonContent";

const d = gurgaon.range;
const images = ["/products/gondola.png", "/products/wall-mounted-cosmetic-retail-display-rack.webp", "/departmental_racks.webp", "/products/incline_fruit_display.webp"];

export default function Showcase() {
  const [on, setOn] = useState(0);
  return (
    <section className="section-pad py-16 sm:py-20 bg-white">
      <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-tight tracking-tight text-navy">{d.title}</h2>
      <p className="mt-4 max-w-[68ch] leading-relaxed text-gray-600">{d.lead}</p>
      <h3 className="mt-10 font-bold text-navy">{d.sub}</h3>
      <div className="mt-4 grid gap-6 lg:grid-cols-[3fr_2fr]">
        <div className="rounded-[2rem] bg-slate-100 p-8">
          <img src={images[on]} alt={d.items[on]} className="h-72 w-full object-contain mix-blend-multiply sm:h-[380px]" />
        </div>
        <ul className="flex flex-col gap-3">
          {d.items.map((name, i) => (
            <li key={name} className="flex-1">
              <button type="button" aria-pressed={on === i} onClick={() => setOn(i)} onMouseEnter={() => setOn(i)}
                className={`flex h-full w-full items-center gap-4 rounded-2xl border-2 p-4 text-left font-bold text-navy transition ${on === i ? "border-navy bg-white shadow-lg" : "border-gray-200"}`}>
                <img src={images[i]} alt="" className="h-14 w-14 rounded-xl bg-slate-100 object-contain p-1" />{name}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <QuoteButton />
        <Link href="/products" className="btn-navy">{d.link}</Link>
      </div>
    </section>
  );
}
