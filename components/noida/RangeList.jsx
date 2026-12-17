import QuoteButton from "@/components/QuoteButton";
import Link from "next/link";
const items = [
  [
    "Double Sided Gondola Retail Display Rack",
    "/products/gondola.png"
  ],
  [
    "Single Sided Wall Retail Display Rack",
    "/products/wall-mounted-cosmetic-retail-display-rack.webp"
  ],
  [
    "Perforated Back Retail Display Rack",
    "/departmental_racks.webp"
  ],
  [
    "Island Fruit and Vegetable Retail Display Rack",
    "/products/incline_fruit_display.webp"
  ]
];

export default function RangeList() {
  return (
    <section className="section-pad py-16 sm:py-20 bg-white">
      <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-tight tracking-tight text-navy">Explore Our Display Rack Range</h2>
      <p className="mt-4 max-w-[68ch] leading-relaxed text-gray-600">Find suitable display racks for your retail space. We manufacture different rack styles to match your store layout, product categories and display requirements.</p>
      <h3 className="mt-10 font-bold text-navy">Featured Products</h3>
      <ul className="mt-4 grid gap-6 lg:grid-cols-2">
        {items.map(([name, src], i) => (
          <li key={name} className="grid grid-cols-[42%_1fr] items-center overflow-hidden rounded-xl bg-steel-100">
            <div className="h-full bg-white p-3 ring-1 ring-inset ring-gray-200"><img src={src} alt={name} loading="lazy" className="h-44 w-full object-contain" /></div>
            <div className="p-5 sm:p-7">
              <span aria-hidden className="text-4xl font-extrabold text-brand">0{i + 1}</span>
              <p className="mt-2 text-lg font-bold leading-snug text-navy">{name}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap gap-3">
        <QuoteButton />
        <Link href="/products" className="btn-navy">Explore Our Complete Product Range</Link>
      </div>
    </section>
  );
}
