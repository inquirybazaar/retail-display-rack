
"use client";

import QuoteButton from "@/components/QuoteButton";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { solutions } from "@/data/indiaPage";
import Heading from "./Heading";

const STICKY_TOP = 96;
const SCROLL_PER_ITEM = 60;

export default function StoreSwitcher() {
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);

  const trackRef = useRef(null);
  const spacerRef = useRef(null);

  const count = solutions.items.length;

  // Pin only on larger screens
  useEffect(() => {
    const query = window.matchMedia(
      "(min-width: 1024px) and (min-height: 700px)"
    );

    const update = () => setPinned(query.matches);

    update();

    query.addEventListener("change", update);

    return () => {
      query.removeEventListener("change", update);
    };
  }, []);

  // Update active solution based on scroll position
  useEffect(() => {
    if (!pinned) return;

    let frame = 0;

    const update = () => {
      frame = 0;

      const spacer = spacerRef.current;
      const track = trackRef.current;

      if (!spacer || !track) return;

      const travel = spacer.offsetHeight;

      if (!travel) return;

      const scrolled =
        STICKY_TOP - track.getBoundingClientRect().top;

      const progress = Math.min(
        Math.max(scrolled / travel, 0),
        1
      );

      setActive(
        Math.min(count - 1, Math.floor(progress * count))
      );
    };

    const onScroll = () => {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    };

    update();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pinned, count]);

  // Select solution and scroll to its position
  const select = (i) => {
    if (!pinned) {
      setActive(i);
      return;
    }

    const track = trackRef.current;
    const spacer = spacerRef.current;

    if (!track || !spacer) {
      setActive(i);
      return;
    }

    const start =
      window.scrollY +
      track.getBoundingClientRect().top -
      STICKY_TOP;

    window.scrollTo({
      top:
        start +
        (spacer.offsetHeight * (i + 0.5)) / count,
      behavior: "smooth",
    });
  };

  return (
    <section className="overflow-x-clip bg-[#F5F6F4] py-16 lg:py-24">
      <div className="section-pad">

        {/* HEADING + QUOTE BUTTON */}
        <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
          <div className="max-w-3xl">
            <Heading
              title={solutions.title}
              paragraphs={solutions.paragraphs}
            />
          </div>

          <div className="flex justify-start lg:justify-end">
            <QuoteButton />
          </div>
        </div>

        {/* STORE SHOWCASE */}
        <div ref={trackRef} className="mt-12">

          <div
            className={`grid gap-5 lg:grid-cols-12 lg:gap-8 ${
              pinned ? "sticky" : ""
            }`}
            style={pinned ? { top: STICKY_TOP } : undefined}
          >

            {/* LEFT: STORE NAVIGATION */}
            <div className="flex flex-col lg:col-span-4">

              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-navy/50">
                  Explore Solutions
                </span>

                <span className="text-xs font-bold text-brand">
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(count).padStart(2, "0")}
                </span>
              </div>

              <div className="flex flex-col border-t border-navy/15">
                {solutions.items.map((s, i) => (
                  <button
                    key={s.name}
                    type="button"
                    aria-pressed={i === active}
                    onClick={() => select(i)}
                    className={`group flex items-center gap-4 border-b border-navy/15 py-5 text-left transition-all duration-300 ${
                      i === active ? "pl-3" : "hover:pl-2"
                    }`}
                  >
                    <span
                      className={`text-xs font-bold transition-colors ${
                        i === active
                          ? "text-brand"
                          : "text-navy/35"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <span
                      className={`flex-1 text-lg font-bold transition-colors sm:text-xl ${
                        i === active
                          ? "text-navy"
                          : "text-navy/50 group-hover:text-navy"
                      }`}
                    >
                      {s.name}
                    </span>

                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 ${
                        i === active
                          ? "bg-brand text-white"
                          : "bg-white text-navy/40 group-hover:bg-navy group-hover:text-white"
                      }`}
                    >
                      <ArrowUpRight size={17} />
                    </span>
                  </button>
                ))}
              </div>

              <p className="mt-6 max-w-full text-sm leading-7 text-navy/55">
                Discover storage solutions designed around different retail
                spaces, layouts and product requirements.
              </p>
            </div>

            {/* RIGHT: ACTIVE SHOWCASE */}
            <div className="relative min-w-0 lg:col-span-8">
              {solutions.items.map((s, i) => (
                <div
                  key={s.name}
                  hidden={i !== active}
                  className="relative"
                >
                  <div className="relative grid min-h-[420px] overflow-hidden bg-white sm:min-h-[500px] md:grid-cols-[0.85fr_1.15fr]">

                    {/* TEXT AREA */}
                    <div className="relative z-10 flex flex-col justify-between p-7 sm:p-10 lg:p-12">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
                          Store Solution /{" "}
                          {String(i + 1).padStart(2, "0")}
                        </span>

                        <h3 className="mt-8 max-w-sm text-3xl font-extrabold leading-[1.12] tracking-tight text-navy sm:text-4xl lg:text-[42px]">
                          {s.name}
                        </h3>

                        <p className="mt-5 max-w-sm text-sm leading-7 text-navy/65 sm:text-base">
                          {s.text}
                        </p>
                      </div>

                      <div className="mt-9 flex items-center gap-3">
                        <span className="h-px w-10 bg-brand" />

                        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-navy/50">
                          Designed for your space
                        </span>
                      </div>
                    </div>

                    {/* IMAGE AREA */}
                    <div className="relative min-h-[300px] overflow-hidden bg-white sm:min-h-[380px] md:min-h-[500px]">
                      <img
                        src={s.image}
                        alt={s.name}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-contain object-center transition-transform duration-700 hover:scale-105"
                      />

                      <div className="absolute bottom-3.5 left-5 z-10 bg-white/95 px-4 py-2">
                        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-navy">
                          Retail Display Solutions
                        </span>
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* EXTRA SCROLL DISTANCE WHILE PINNED */}
          {pinned && (
            <div
              ref={spacerRef}
              aria-hidden="true"
              style={{
                height: `${(count - 1) * SCROLL_PER_ITEM}vh`,
              }}
            />
          )}

        </div>
      </div>
    </section>
  );
}
