import QuoteButton from "@/components/QuoteButton";
import { wrap, h2 } from "./sectionStyles";
import { Cog, Ruler, Flame, PaintBucket, ShieldCheck, Scaling } from "lucide-react";

const split = (s) => s.split("|");
const icons = [Cog, Ruler, Flame, PaintBucket, ShieldCheck, Scaling];

export default function FactoryPlate() {
  const specs = split("CRC turret punch press|NC press brakes|In-house welding shop|Tank phosphating and powder coating|Strength and rust-resistance testing|Custom rack sizes for different store layouts");
  return (
    <section className={`${wrap} grid items-center gap-12 bg-steel-100 lg:grid-cols-2`}>
      <div className="space-y-4 leading-relaxed text-gray-600">
        <h2 className={h2}>Display Steel Racks Manufactured for Delhi Retail Stores</h2>
        <p>Arya Insulation designs and manufactures steel display racks for retail stores, supermarkets, warehouses and showrooms. Based in Najafgarh, South West Delhi, we have been manufacturing display and storage solutions since 2011.</p>
        <p>Our in-house manufacturing process includes punching, bending, welding and powder coating, helping us maintain quality throughout production. We work according to your store requirements, including rack dimensions, shelf count, material and finish.</p>
        <p>Whether you are opening a new retail store or upgrading an existing shop, we can help you choose suitable display rack configurations.</p>
      </div>
      <div className="rounded-3xl bg-navy p-6 text-white shadow-glass sm:p-8">
        <h3 className="text-lg font-bold">Our manufacturing facilities and capabilities include:</h3>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {specs.map((s, i) => {
            const Icon = icons[i];
            return (
              <li key={s} className="rounded-xl bg-white/10 p-4 text-sm font-semibold">
                <Icon aria-hidden className="mb-3 h-6 w-6 text-brand-400" />{s}
              </li>
            );
          })}
        </ul>
      </div>
    <div className="mt-10 flex justify-center lg:col-span-2">
<QuoteButton />
</div>
</section>
  );
}
