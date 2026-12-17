import QuoteButton from "@/components/QuoteButton";
const cats = [
  [
    "Supermarket Retail Display Racks",
    "Display racks for supermarkets, departmental stores and large retail outlets."
  ],
  [
    "Grocery & Kirana Retail Display Racks",
    "Shelving solutions for grocery shops, general stores and kirana stores."
  ],
  [
    "Fruit & Vegetable Retail Display Racks",
    "Dedicated display units for fresh fruits and vegetables."
  ],
  [
    "Garment Retail Display Racks",
    "Clothing racks and display stands for apparel and fashion stores."
  ],
  [
    "Shoe & Bag Retail Display Racks",
    "Organised display solutions for footwear and bag shops."
  ],
  [
    "Medical Store Retail Display Racks",
    "Shelving for medicines, healthcare products and pharmacy essentials."
  ],
  [
    "Mobile & Electronics Retail Display Racks",
    "Display units for mobile phones, accessories and electronic products."
  ],
  [
    "Stationery, Cosmetic & Hardware Retail Display Racks",
    "Practical shelving for stationery, cosmetics and hardware shops."
  ],
  [
    "Bakery, Snacks & Cold Drink Retail Display Racks",
    "Product display racks for bakeries, snack shops and beverage outlets."
  ],
  [
    "Wall Panel & Promotional Retail Display Racks",
    "Wall-mounted and promotional display solutions for retail spaces."
  ]
];

export default function CategoryIndex() {
  return (
    <section className="section-pad py-16 sm:py-20 bg-white">
      <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-tight tracking-tight text-navy">Shop by Category</h2>
      <p className="mt-4 max-w-[68ch] leading-relaxed text-gray-600">Explore our range of steel display racks for different retail businesses in Noida.</p>
      <ol className="mt-10 grid gap-x-12 border-t-2 border-navy lg:grid-cols-2">
        {cats.map(([n, t], i) => (
          <li key={n} className="group flex gap-5 border-b border-gray-200 px-2 py-5 transition hover:bg-steel-100">
            <span aria-hidden className="w-9 shrink-0 text-xl font-extrabold text-gray-400 group-hover:text-brand">{String(i + 1).padStart(2, "0")}</span>
            <div><h3 className="font-bold text-navy">{n}</h3><p className="mt-1 text-sm text-gray-600">{t}</p></div>
          </li>
        ))}
      </ol>
    <div className="mt-10 flex justify-center">
<QuoteButton />
</div>
</section>
  );
}
