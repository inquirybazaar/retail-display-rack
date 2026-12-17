import QuoteButton from "@/components/QuoteButton";
const stores = [
  [
    "Supermarkets & Grocery Stores",
    "Gondola racks, wall racks and centre display units for organised product placement and convenient shopping aisles.",
    "/images/industries/store_display_racks.webp"
  ],
  [
    "Garment & Apparel Stores",
    "Garment display racks and clothing stands for displaying apparel, collections and accessories.",
    "/images/industries/garments_o.webp"
  ],
  [
    "Footwear, Beauty & Pharmacy Stores",
    "Display solutions for shoes, bags, cosmetics, healthcare products and medicines.",
    "/images/industries/multi.webp"
  ],
  [
    "Electronics, Books & Gifts Stores",
    "Display racks for mobile accessories, electronic products, books, stationery and gift items.",
    "/images/industries/elec.webp"
  ],
  [
    "Fixtures & Accessories",
    "Retail display fixtures and accessories to organise merchandise and make better use of available store space.",
    "/products/two-way-garment-retail-display-stand.webp"
  ],
  [
    "Counters, Trolleys & Baskets",
    "Checkout counters, shopping trolleys and baskets for supermarkets and retail businesses.",
    "/products/onion_potato.webp"
  ]
];

export default function StoreMosaic() {
  return (
    <section className="section-pad py-16 sm:py-20 bg-white">
      <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-tight tracking-tight text-navy">Racks for Every Store Type</h2>
      <p className="mt-4 max-w-[68ch] leading-relaxed text-gray-600">Different stores need different display arrangements. We manufacture retail display racks and fixtures suited to a variety of businesses in Noida.</p>
      <ul className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {stores.map(([n, t, src]) => (
          <li key={n} className="group relative flex min-h-[340px] items-end overflow-hidden rounded-xl">
            <img src={src} alt={n} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
            <div className="relative w-full bg-gradient-to-t from-navy via-navy/90 to-transparent p-6 pt-20 text-white">
              <h3 className="text-lg font-extrabold">{n}</h3>
              <p className="mt-2 text-sm text-white/85">{t}</p>
            </div>
          </li>
        ))}
      </ul>
    <div className="mt-10 flex justify-center">
<QuoteButton />
</div>
</section>
  );
}
