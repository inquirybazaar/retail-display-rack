import QuoteButton from "@/components/QuoteButton";
import { wrap, h2, lead } from "./sectionStyles";
import { ShoppingCart, ShoppingBasket, Apple, Shirt, Footprints, Pill, Smartphone, PencilRuler, Croissant, Megaphone } from "lucide-react";

const icons = [ShoppingCart, ShoppingBasket, Apple, Shirt, Footprints, Pill, Smartphone, PencilRuler, Croissant, Megaphone];

export default function AisleSigns() {
  const cats = [
    ["Supermarket", "Display racks for supermarkets, departmental stores and large retail outlets."],
    ["Grocery & Kirana", "Shelving solutions for grocery shops, general stores and kirana stores."],
    ["Fruit & Vegetable", "Dedicated display units for fresh fruits and vegetables."],
    ["Garment", "Clothing racks and display stands for apparel and fashion stores."],
    ["Shoe & Bag", "Organised display solutions for footwear and bag shops."],
    ["Medical Store", "Shelving for medicines, healthcare products and pharmacy essentials."],
    ["Mobile & Electronics", "Display units for mobile phones, accessories and electronic products."],
    ["Stationery, Cosmetic & Hardware", "Practical shelving for stationery, cosmetics and hardware shops."],
    ["Bakery, Snacks & Cold Drink", "Product display racks for bakeries, snack shops and beverage outlets."],
    ["Wall Panel & Promotional", "Wall-mounted and promotional display solutions for retail spaces."],
  ];
  return (
    <section className={`${wrap} bg-white`}>
      <h2 className={h2}>Shop by Category</h2>
      <p className={lead}>Explore our range of steel display racks for different retail businesses in Delhi.</p>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {cats.map(([n, d], i) => {
          const Icon = icons[i];
          return (
            <li key={n} className="group rounded-2xl border border-gray-200 bg-white shadow-sm p-5 transition hover:-translate-y-1 hover:border-brand hover:shadow-glass">
              <span className="inline-flex rounded-xl bg-steel-100 p-3 text-navy group-hover:bg-brand group-hover:text-white"><Icon aria-hidden className="h-6 w-6" /></span>
              <h3 className="mt-4 font-bold leading-snug text-navy">{n} Retail Display Racks</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{d}</p>
            </li>
          );
        })}
      </ul>
    <div className="mt-10 flex justify-center">
<QuoteButton />
</div>
</section>
  );
}
