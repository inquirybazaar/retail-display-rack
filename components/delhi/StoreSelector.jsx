"use client";
import QuoteButton from "@/components/QuoteButton";
import { useState } from "react";
import {
  ArrowRight,
  Footprints,
  LayoutGrid,
  Shirt,
  ShoppingBasket,
  ShoppingCart,
  Smartphone,
} from "lucide-react";
import { wrap, h2, lead } from "./sectionStyles";

const stores = [
  {
    name: "Supermarkets & Grocery Stores",
    text: "Gondola racks, wall racks and centre display units for organised product placement and convenient shopping aisles.",
    src: "/images/industries/store_display_racks.webp",
    icon: ShoppingCart,
  },
  {
    name: "Garment & Apparel Stores",
    text: "Garment display racks and clothing stands for displaying apparel, collections and accessories.",
    src: "/images/industries/garments_o.webp",
    icon: Shirt,
  },
  {
    name: "Footwear, Beauty & Pharmacy Stores",
    text: "Display solutions for shoes, bags, cosmetics, healthcare products and medicines.",
    src: "/images/industries/multi.webp",
    icon: Footprints,
  },
  {
    name: "Electronics, Books & Gifts Stores",
    text: "Display racks for mobile accessories, electronic products, books, stationery and gift items.",
    src: "/images/industries/elec.webp",
    icon: Smartphone,
  },
  {
    name: "Fixtures & Accessories",
    text: "Retail display fixtures and accessories to organise merchandise and make better use of available store space.",
    src: "/products/two-way-garment-retail-display-stand.webp",
    icon: LayoutGrid,
  },
  {
    name: "Counters, Trolleys & Baskets",
    text: "Checkout counters, shopping trolleys and baskets for supermarkets and retail stores.",
    src: "/products/onion_potato.webp",
    icon: ShoppingBasket,
  },
];

export default function StoreSelector() {
  const [on, setOn] = useState(0);

  return (
    <section className={`${wrap} bg-white`}>
      <h2 className={h2}>Racks for Every Store Type</h2>
      <p className={lead}>
        Different stores need different display arrangements. We manufacture retail display racks and fixtures suited to a variety of business requirements.
      </p>

      <div className="mt-8 grid gap-5">
        {/* Selector: compact tiles in one row on desktop */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {stores.map(({ name, icon: Icon }, i) => {
            const active = on === i;
            return (
              <button
                key={name}
                type="button"
                aria-pressed={active}
                onClick={() => setOn(i)}
                className={`flex flex-col items-start gap-3 rounded-2xl border p-3 text-left text-[13px] font-bold leading-snug transition ${
                  active
                    ? "border-navy bg-navy text-white shadow-lg"
                    : "border-gray-200 bg-white text-navy hover:border-orange-500 hover:shadow-md"
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    active ? "bg-orange-500 text-white" : "bg-orange-100 text-orange-600"
                  }`}
                >
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                {name}
              </button>
            );
          })}
        </div>

        {/* Selected store */}
        <div>
          {stores.map(({ name, text, src }, i) => (
            <figure
              key={name}
              hidden={on !== i}
              className="overflow-hidden rounded-3xl border border-gray-200 bg-slate-50 shadow-xl"
            >
              <div className="grid lg:grid-cols-[3fr_2fr] lg:items-center">
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 sm:aspect-[16/10]">
                  {/* Blurred copy fills any space around the full photo */}
                  <img
                    src={src}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-2xl"
                  />
                  <img
                    src={src}
                    alt={name}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-contain"
                  />
                </div>
                <figcaption className="flex flex-col gap-5 items-start border-t-4 border-orange-500 p-6 sm:p-8 lg:border-t-0 lg:p-10">
                  <div>
                    <h3 className="text-2xl font-extrabold text-navy">{name}</h3>
                    <p className="mt-2 leading-relaxed text-gray-600">{text}</p>
                  </div>
                  <QuoteButton className="btn-orange justify-center">
                    Get a Quotation <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </QuoteButton>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}