import QuoteButton from "@/components/QuoteButton";
import { wrap, h2, lead } from "./sectionStyles";
import Link from "next/link";

export default function ShelfRange() {
  const items = [
    ["Double Sided Gondola Retail Display Rack", "/products/gondola.png"],
    ["Single Sided Wall Retail Display Rack", "/products/wall-mounted-cosmetic-retail-display-rack.webp"],
    ["Perforated Back Retail Display Rack", "/departmental_racks.webp"],
    ["Island Fruit and Vegetable Retail Display Rack", "/products/incline_fruit_display.webp"],
  ];
  return (
    <section className={`${wrap} bg-white`}>
<div className="flex flex-wrap items-center justify-between gap-6">
  <div>
    <h2 className={h2}>Explore Our Display Rack Range</h2>
    <p className={lead}>
      Find the right display rack for your retail space. We manufacture different rack styles to suit store layouts, product categories and display requirements.
    </p>
  </div>
  <Link href="/products" className="btn-orange">
    Explore Our Complete Product Range
  </Link>
</div>

      <h3 className="mt-10 text-lg font-bold text-navy">Featured Products</h3>
      <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(([name, src]) => (
          <li key={name} className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-glass">
            <div className="bg-steel-100 p-5">
              <img src={src} alt={name} loading="lazy" className="h-52 w-full object-contain mix-blend-multiply transition duration-300 group-hover:scale-105" />
            </div>
            <div className="flex flex-1 flex-col justify-between gap-4 p-5">
              <p className="font-bold leading-snug text-navy">{name}</p>
              <QuoteButton product={name} className="text-sm font-bold text-brand hover:underline">Get a Quotation</QuoteButton>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
