import QuoteButton from "@/components/QuoteButton";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ghaziabad } from "@/data/ghaziabadContent";

const d = ghaziabad.range;

export default function FeaturedBento() {
  const mainItem = d.items[0];
  const sideItems = d.items.slice(1, 5);

  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="section-pad">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[62ch]">
            <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-tight tracking-tight text-navy">
              {d.title}
            </h2>
            <p className="mt-4 leading-relaxed text-gray-600">
              {d.lead}
            </p>
          </div>

          <Link href="/products" className="btn-navy self-start lg:self-auto">
            {d.link}
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <h3 className="mt-10 text-sm font-bold uppercase tracking-[0.18em] text-brand">
          {d.sub}
        </h3>

        {/* Main Layout */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">

          {/* LEFT - Main Featured Card */}
          {mainItem && (
            <div className="group relative flex min-h-[350px] flex-col justify-between overflow-hidden rounded-[28px] bg-navy lg:min-h-[540px]">
              <img
                src={mainItem[1]}
                alt={mainItem[0]}
                loading="lazy"
                className="absolute inset-0 h-full w-full bg-white object-contain p-8 transition duration-500 group-hover:scale-105"
              />

              <span className="relative m-5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand text-sm font-extrabold text-white">
                1
              </span>

              <p className="relative bg-gradient-to-t from-navy via-navy/90 to-transparent px-6 pb-6 pt-16 text-[22px] font-extrabold leading-snug text-white">
                {mainItem[0]}
              </p>
            </div>
          )}

          {/* RIGHT - 2x2 Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {sideItems.map(([name, src], i) => (
              <div
                key={name}
                className="group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[28px] bg-steel-100"
              >
                <img
                  src={src}
                  alt={name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full mix-blend-multiply object-contain p-6 transition duration-500 group-hover:scale-105"
                />

                <span className="relative m-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy text-sm font-extrabold text-white">
                  {i + 2}
                </span>

                <p className="relative bg-gradient-to-t from-steel-100 via-steel-100/90 to-transparent px-5 pb-5 pt-12 text-[17px] font-extrabold leading-snug text-navy">
                  {name}
                </p>
              </div>
            ))}
          </div>

        </div>
      <div className="mt-10 flex justify-center">
<QuoteButton />
</div>
</div>
    </section>
  );
}
