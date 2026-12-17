"use client";
import QuoteButton from "@/components/QuoteButton";
import { useEffect, useRef, useState } from "react";
import { gurgaon } from "@/data/gurgaonContent";

const d = gurgaon.steps;
const N = d.items.length;
const VH_PER_STEP = 80; // scroll distance (in vh) spent on each step

export default function StepTabs() {
  const [on, setOn] = useState(0);
  const wrapRef = useRef(null);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const idx = Math.min(N - 1, Math.floor(progress * N));
      setOn((prev) => (prev === idx ? prev : idx));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Clicking a tab scrolls the page to that step's position
  const goTo = (i) => {
    const el = wrapRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const scrollable = el.offsetHeight - window.innerHeight;
    // aim for the middle of that step's scroll range
    const target = top + ((i + 0.5) / N) * scrollable;
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  return (
    // Tall wrapper creates the scroll distance that drives the steps
    <section
      ref={wrapRef}
      className="relative bg-slate-50"
      style={{ height: `${N * VH_PER_STEP + 100}vh` }}
    >
      {/* Pinned panel */}
      <div className="sticky top-0 flex h-screen items-center overflow-y-auto">
        <div className="section-pad w-full py-10 sm:py-16">
          <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-tight tracking-tight text-navy">
            {d.title}
          </h2>
          <p className="mt-4 max-w-[68ch] leading-relaxed text-gray-600">{d.lead}</p>

          {/* Progress tabs */}
          <div className="mt-8 grid grid-cols-4 gap-2">
            {d.items.map((s, i) => (
              <button
                key={s.title}
                type="button"
                aria-pressed={on === i}
                aria-label={s.title}
                onClick={() => goTo(i)}
                className="text-left"
              >
                <span className="block h-2 overflow-hidden rounded-full bg-gray-300">
                  <span
                    className={`block h-full rounded-full bg-brand transition-all duration-500 ease-out ${
                      i <= on ? "w-full" : "w-0"
                    }`}
                  />
                </span>
                <span
                  className={`mt-3 block text-sm font-bold transition-colors ${
                    on === i ? "text-navy" : "text-gray-500"
                  }`}
                >
                  <span className="md:hidden">{i + 1}</span>
                  <span className="hidden md:inline">{s.title}</span>
                </span>
              </button>
            ))}
          </div>

          {/* Step panels */}
          {d.items.map((s, i) => (
            <div
              key={s.title}
              hidden={on !== i}
              className="mt-6 animate-[stepIn_0.45s_ease-out] rounded-[2rem] bg-white p-7 shadow-lg sm:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-2">
                <div>
                  <h3 className="text-2xl font-extrabold text-navy">{s.title}</h3>
                  <p className="mt-4 leading-relaxed text-gray-600">{s.text}</p>
                </div>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {s.list.map((l) => (
                    <li key={l} className="rounded-2xl bg-slate-100 p-4 text-sm font-semibold text-navy">
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          <div className="mt-5 flex flex-col items-center gap-3">
            <QuoteButton />
            <p className="text-center text-xs font-semibold uppercase tracking-widest text-gray-400">Step {on + 1} of {N} · keep scrolling</p>
          </div>
        </div>
      </div>

    
    </section>
  );
}