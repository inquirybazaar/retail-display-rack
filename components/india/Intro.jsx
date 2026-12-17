import QuoteButton from "@/components/QuoteButton";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  LayoutGrid,
  Rows3,
  ScanBarcode,
  Shirt,
} from "lucide-react";
import { hero } from "@/data/indiaPage";

const range = [
  { label: "Two-way gondolas", icon: LayoutGrid },
  { label: "Shelving systems", icon: Rows3 },
  { label: "Hanging rails", icon: Shirt },
  { label: "Checkout counters", icon: ScanBarcode },
];

const sectors = ["Supermarkets", "Retail stores", "Showrooms", "Commercial spaces"];

export default function Intro() {
  const [lead, ...rest] = hero.paragraphs;

  return (
    <section className="bg-gradient-to-b from-slate-50 to-white py-14 lg:py-24">
      <div className="section-pad">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Story */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.18em] text-orange-600">
              <span aria-hidden="true" className="h-0.5 w-8 bg-orange-500" />
              Display rack manufacturer
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-navy sm:text-[42px]">
              Steel racks built to fit{" "}
              <span className="text-orange-500">your shop space</span>
            </h2>

            <p className="mt-6 text-[18px] font-medium leading-relaxed text-navy sm:text-[20px]">
              {lead}
            </p>

            {rest.map((p) => (
              <p key={p} className="mt-4 text-[16px] leading-relaxed text-navy/70">
                {p}
              </p>
            ))}

            <ul className="mt-8 flex flex-wrap gap-3">
              {sectors.map((s) => (
                <li
                  key={s}
                  className="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white px-4 py-2 text-sm font-semibold text-navy shadow-sm"
                >
                  <Check aria-hidden="true" className="h-4 w-4 text-orange-500" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Highlight panel */}
          <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-xl shadow-navy/5 sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-4 border-b border-navy/10 pb-6">
              <p className="text-6xl font-extrabold leading-none text-orange-500">15+</p>
              <p className="text-[15px] font-semibold leading-snug text-navy">
                years of experience in
                <br />
                retail display solutions
              </p>
            </div>

            <p className="mt-6 text-sm font-bold uppercase tracking-wider text-navy/50">
              Our range
            </p>

            <ul className="mt-4 grid grid-cols-2 gap-3">
              {range.map(({ label, icon: Icon }) => (
                <li
                  key={label}
                  className="group rounded-2xl bg-slate-50 p-4 transition hover:-translate-y-1 hover:bg-navy"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-orange-600 transition group-hover:bg-orange-500 group-hover:text-white">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <p className="mt-3 text-[15px] font-semibold leading-snug text-navy group-hover:text-white">
                    {label}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Call to action */}
        <div className="relative mt-14 overflow-hidden rounded-3xl bg-navy p-7 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-orange-500/25 blur-3xl"
          />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-2xl text-[19px] font-semibold leading-relaxed text-white sm:text-[22px]">
              {hero.cta}
            </p>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <QuoteButton className="btn-orange justify-center !py-3">
                Get a Quote <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </QuoteButton>
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-navy"
              >
                Explore Products
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}