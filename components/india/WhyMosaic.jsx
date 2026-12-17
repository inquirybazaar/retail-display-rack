import QuoteButton from "@/components/QuoteButton";
import { why } from "@/data/indiaPage";
import Heading from "./Heading";
import { ArrowUpRight } from "lucide-react";

// one entry per reason: desktop column span and colour
const cells = [
  "lg:col-span-5 bg-navy text-white",
  "lg:col-span-4 bg-brand text-navy",
  "lg:col-span-3 bg-white",
  "lg:col-span-4 bg-white",
  "lg:col-span-8 bg-steel-100",
  "lg:col-span-5 bg-white",
  "lg:col-span-7 lg:last:col-span-7 bg-navy text-white",
];

// products on each shelf: [x, width, height, colour]
const shelves = [
  { y: 98, items: [[112, 30, 46, "fill-brand"], [148, 30, 46, "fill-brand"], [196, 18, 54, "fill-navy"], [220, 18, 54, "fill-navy"], [244, 18, 54, "fill-navy"], [288, 70, 34, "fill-navy/30"]] },
  { y: 172, items: [[112, 52, 36, "fill-navy/30"], [170, 52, 36, "fill-navy/30"], [244, 26, 50, "fill-brand"], [276, 26, 50, "fill-brand"], [322, 18, 44, "fill-navy"], [346, 18, 44, "fill-navy"]] },
  { y: 246, items: [[112, 22, 52, "fill-navy"], [140, 22, 52, "fill-navy"], [184, 76, 32, "fill-brand"], [282, 36, 46, "fill-navy/30"], [324, 36, 46, "fill-navy/30"]] },
];

function RackIllustration() {
  return (
    <svg viewBox="0 0 480 310" aria-hidden="true" className="mx-auto w-full max-w-[520px]">
      <circle cx="240" cy="150" r="145" className="fill-steel-100" />
      <rect x="96" y="30" width="288" height="240" rx="6" className="fill-white" />

      {shelves.map(({ y, items }) => (
        <g key={y}>
          {items.map(([x, w, h, colour]) => (
            <g key={x}>
              <rect x={x} y={y - h} width={w} height={h} rx="4" className={colour} />
              <rect x={x + 4} y={y - h / 2 - 5} width={w - 8} height="10" rx="2" className="fill-white/80" />
            </g>
          ))}
          <rect x="90" y={y} width="300" height="10" rx="3" className="fill-navy" />
          <rect x="90" y={y + 7} width="300" height="3" className="fill-brand" />
        </g>
      ))}

      <rect x="86" y="22" width="10" height="260" rx="3" className="fill-navy" />
      <rect x="384" y="22" width="10" height="260" rx="3" className="fill-navy" />
      <rect x="76" y="270" width="328" height="14" rx="4" className="fill-navy" />
      <rect x="40" y="288" width="400" height="3" rx="1.5" className="fill-navy/15" />
    </svg>
  );
}

export default function WhyMosaic() {
  return (
    <section className="bg-soft py-14 lg:py-20">
      <div className="section-pad">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Heading title={why.title} paragraphs={why.paragraphs} />
          </div>
          <div className="hidden lg:block">
            <RackIllustration />
          </div>
        </div>


{/* WHY CHOOSE US - SIMPLE GRID */}
<div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

  {why.items.map(([title, text], i) => (
    <article
      key={title}
      className="group relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-2xl border border-navy/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg hover:shadow-navy/5"
    >
      {/* Number and Accent */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-extrabold tracking-widest text-brand">
          {String(i + 1).padStart(2, "0")}
        </span>

        <span className="h-2 w-2 rounded-full bg-orange-400 transition-transform duration-300 group-hover:scale-150" />
      </div>

      {/* Content */}
      <div className="mt-10">
        <h3 className="text-xl font-extrabold leading-snug text-navy">
          {title}
        </h3>

        <p className="mt-3 text-[14px] leading-7 text-gray-600">
          {text}
        </p>
      </div>

      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-brand transition-all duration-500 group-hover:w-full" />
    </article>
  ))}

</div>
<div className="mt-10 flex flex-col items-center justify-center gap-4 rounded-2xl bg-navy px-6 py-8 text-center sm:flex-row sm:justify-between sm:px-10">
  <div>
    <h3 className="text-xl font-extrabold text-white sm:text-2xl">
      Looking for the Right Storage Solution?
    </h3>
    <p className="mt-2 text-sm text-white/75">
      Share your requirements and get a customised quotation from our team.
    </p>
  </div>

  <QuoteButton className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-orange-500">
    Get a Quote
    <ArrowUpRight size={18} />
  </QuoteButton>
</div>
      </div>
    </section>
  );
}