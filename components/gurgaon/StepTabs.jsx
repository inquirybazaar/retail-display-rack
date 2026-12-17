"use client";
import { useState } from "react";
import { gurgaon } from "@/data/gurgaonContent";

const d = gurgaon.steps;

export default function StepTabs() {
  const [on, setOn] = useState(0);
  return (
    <section className="section-pad py-16 sm:py-20 bg-slate-50">
      <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-tight tracking-tight text-navy">{d.title}</h2>
      <p className="mt-4 max-w-[68ch] leading-relaxed text-gray-600">{d.lead}</p>
      <div className="mt-10 grid grid-cols-4 gap-2">
        {d.items.map((s, i) => (
          <button key={s.title} type="button" aria-pressed={on === i} aria-label={s.title} onClick={() => setOn(i)} className="text-left">
            <span className={`block h-2 rounded-full ${i <= on ? "bg-brand" : "bg-gray-300"}`} />
            <span className={`mt-3 block text-sm font-bold ${on === i ? "text-navy" : "text-gray-500"}`}>
              <span className="md:hidden">{i + 1}</span><span className="hidden md:inline">{s.title}</span>
            </span>
          </button>
        ))}
      </div>
      {d.items.map((s, i) => (
        <div key={s.title} hidden={on !== i} className="mt-6 rounded-[2rem] bg-white p-7 shadow-lg sm:p-10">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h3 className="text-2xl font-extrabold text-navy">{s.title}</h3>
              <p className="mt-4 leading-relaxed text-gray-600">{s.text}</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {s.list.map((l) => <li key={l} className="rounded-2xl bg-slate-100 p-4 text-sm font-semibold text-navy">{l}</li>)}
            </ul>
          </div>
        </div>
      ))}
    </section>
  );
}
