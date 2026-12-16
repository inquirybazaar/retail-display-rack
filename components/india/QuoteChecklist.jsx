"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import QuoteModal from "@/components/QuoteModal";
import { price } from "@/data/indiaPage";
import Heading from "./Heading";

export default function QuoteChecklist() {
  const [ticked, setTicked] = useState([]);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const toggle = (item) => setTicked((t) => (t.includes(item) ? t.filter((x) => x !== item) : [...t, item]));
  const [general, delhi] = price.after;

  return (
    <section className="bg-soft py-14 lg:py-20">
      <div className="section-pad grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <Heading title={price.title} paragraphs={price.paragraphs} />
          <p className="mt-4 text-[16px] leading-relaxed text-navy/80">{general}</p>
          <p className="mt-4 text-[16px] leading-relaxed text-navy/80">{delhi}</p>
          <Link href="/#price" className="mt-3 inline-block text-sm font-bold underline decoration-brand decoration-2 underline-offset-4">
            See the Delhi price examples
          </Link>
        </div>

        {/* quote slip */}
        <div className="rounded-t-3xl border-t-8 border-brand bg-white p-6 shadow-glass sm:p-9">
          <p className="text-lg font-extrabold">{price.listTitle}</p>
          <ul className="mt-4">
            {price.checklist.map((item) => (
              <li key={item} className="border-b border-dashed border-navy/20">
                <label className="flex cursor-pointer items-center gap-3 py-3.5 text-[15.5px]">
                  <input type="checkbox" checked={ticked.includes(item)} onChange={() => toggle(item)} className="h-5 w-5 shrink-0 accent-orange-500" />
                  {item}
                </label>
              </li>
            ))}
          </ul>
          <p aria-live="polite" className="mt-4 text-sm font-semibold text-navy/60">
            {ticked.length} of {price.checklist.length} details ready
          </p>
          <button type="button" onClick={() => setOpen(true)} className="btn-orange mt-4 w-full justify-center text-center">
            {price.cta} <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0" />
          </button>
        </div>
      </div>

      <QuoteModal open={open} onClose={close} />
    </section>
  );
}
