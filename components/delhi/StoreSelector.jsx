"use client";
import { wrap, h2, lead } from "./sectionStyles";
import { useState } from "react";

export default function StoreSelector() {
  const [on, setOn] = useState(0);
  const stores = [
    ["Supermarkets & Grocery Stores", "Gondola racks, wall racks and centre display units for organised product placement and convenient shopping aisles.", "/images/industries/store_display_racks.webp"],
    ["Garment & Apparel Stores", "Garment display racks and clothing stands for displaying apparel, collections and accessories.", "/images/industries/garments_o.webp"],
    ["Footwear, Beauty & Pharmacy Stores", "Display solutions for shoes, bags, cosmetics, healthcare products and medicines.", "/images/industries/multi.webp"],
    ["Electronics, Books & Gifts Stores", "Display racks for mobile accessories, electronic products, books, stationery and gift items.", "/images/industries/elec.webp"],
    ["Fixtures & Accessories", "Retail display fixtures and accessories to organise merchandise and make better use of available store space.", "/products/two-way-garment-retail-display-stand.webp"],
    ["Counters, Trolleys & Baskets", "Checkout counters, shopping trolleys and baskets for supermarkets and retail stores.", "/products/onion_potato.webp"],
  ];
  return (
    <section className={`${wrap} bg-white`}>
      <h2 className={h2}>Racks for Every Store Type</h2>
      <p className={lead}>Different stores need different display arrangements. We manufacture retail display racks and fixtures suited to a variety of business requirements.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        {stores.map(([n], i) => (
          <button key={n} type="button" aria-pressed={on === i} onClick={() => setOn(i)}
            className={`rounded-full border px-5 py-2.5 text-sm font-bold transition ${on === i ? "border-navy bg-navy text-white" : "border-gray-300 text-navy hover:border-navy"}`}>{n}</button>
        ))}
      </div>
      {stores.map(([n, d, src], i) => (
        <figure key={n} hidden={on !== i} className="mt-8 overflow-hidden rounded-3xl bg-steel-100">
          <div className="grid lg:grid-cols-[1.3fr_1fr]">
            <img src={src} alt={n} loading="lazy" className="h-72 w-full object-cover lg:h-[420px]" />
            <figcaption className="flex flex-col items-start justify-center gap-4 p-8 lg:p-12">
              <h3 className="text-2xl font-extrabold text-navy">{n}</h3>
              <p className="leading-relaxed text-gray-600">{d}</p>
              <a href="#delhi-quote" className="btn-orange">Get a Quotation</a>
            </figcaption>
          </div>
        </figure>
      ))}
    </section>
  );
}
