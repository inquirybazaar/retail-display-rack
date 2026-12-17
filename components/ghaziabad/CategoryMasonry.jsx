import QuoteButton from "@/components/QuoteButton";

import {
  ArrowUpRight,
  Warehouse,
  Layers3,
  Boxes,
  Package,
  Container,
  Settings,
  Factory,
  ShoppingBasket,
  LayoutGrid,
  Truck,
  Store,
} from "lucide-react";

import { ghaziabad } from "@/data/ghaziabadContent";

const d = ghaziabad.categories;

// Assign suitable icons to categories in order
const categoryIcons = [
  Warehouse,
  Layers3,
  Boxes,
  Package,
  Container,
  Settings,
  Factory,
  ShoppingBasket,
  LayoutGrid,
  Truck,
  Store,
];

export default function CategoryMasonry() {
  return (
    <section className="bg-[#F5F7F9] py-16 lg:py-24">
      <div className="section-pad">

        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-navy/15 pb-9 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand">
              Our Solutions / Product Range
            </span>

            <h2 className="mt-4 text-[clamp(32px,4vw,48px)] font-extrabold leading-[1.1] tracking-tight text-navy">
              {d.title}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-gray-600">
            {d.lead}
          </p>
        </div>

        {/* Main Structure */}
        <div className="grid gap-6 lg:grid-cols-12">

{/* LEFT INFORMATION PANEL */}
<div className="relative flex h-fit flex-col overflow-hidden bg-navy p-7 text-white lg:sticky lg:top-28 lg:col-span-4 lg:self-start lg:p-9">

  <div>
    <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">
      Product Overview
    </span>

    <h3 className="mt-7 text-3xl font-extrabold leading-tight lg:text-[34px]">
      Everything You Need.
      <span className="mt-2 block text-orange-400">
        One Complete Range.
      </span>
    </h3>

    <p className="mt-4 text-sm leading-7 text-white/65">
      Explore our range of products and solutions, developed
      to meet diverse commercial and industrial requirements.
    </p>
  </div>

  <div className="mt-8 border-t border-white/20 pt-5">
    <span className="text-xs uppercase tracking-widest text-white/50">
      Available Categories
    </span>

    <div className="mt-2 flex items-center justify-between">
      <span className="text-5xl font-extrabold tracking-tight">
        {String(d.items.length).padStart(2, "0")}
      </span>

      <span className="text-sm text-white/60">
        Explore our range
      </span>
    </div>
  </div>

  <div className="pointer-events-none absolute -bottom-28 -right-20 h-64 w-64 rounded-full border-[35px] border-white/[0.04]" />

</div>

          {/* RIGHT CATEGORY DIRECTORY */}
          <div className="bg-white px-6 py-3 lg:col-span-8 lg:px-10">

            <div className="flex items-center justify-between border-b border-gray-200 py-5">
              <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-gray-400">
                Category Details
              </span>

              <span className="text-xs font-bold text-gray-400">
                {d.items.length} Solutions
              </span>
            </div>

            <div>
              {d.items.map(([name, text], i) => {
                const Icon = categoryIcons[i % categoryIcons.length];

                return (
                  <div
                    key={name}
                    className="group grid grid-cols-[42px_1fr_64px] items-center gap-4 border-b border-gray-200 py-6 transition-colors hover:bg-[#F8FAFC] sm:grid-cols-[55px_1fr_76px] sm:gap-5"
                  >

                    {/* Number */}
                    <span className="text-lg font-extrabold text-brand/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    {/* Content */}
                    <div>
                      <h3 className="text-lg font-extrabold text-navy transition-colors group-hover:text-brand sm:text-xl">
                        {name}
                      </h3>

                      <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
                        {text}
                      </p>
                    </div>

                    {/* Category Icon */}
                    <div className="flex justify-end">
                      <span className="grid h-12 w-12 place-items-center rounded-xl border border-[#E4EAF0] bg-[#F1F5F9] text-navy transition-all duration-300 group-hover:border-brand/20 group-hover:bg-navy group-hover:text-white sm:h-14 sm:w-14">
                        <Icon
                          strokeWidth={1.6}
                          className="h-6 w-6 transition-transform duration-300 group-hover:scale-110 sm:h-7 sm:w-7"
                        />
                      </span>
                    </div>

                  </div>
                );
              })}
            </div>

          </div>
        </div>

      <div className="mt-10 flex justify-center">
<QuoteButton />
</div>
</div>
    </section>
  );
}
