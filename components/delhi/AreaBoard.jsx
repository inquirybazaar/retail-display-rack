import QuoteButton from "@/components/QuoteButton";
import { wrap, h2 } from "./sectionStyles";
import { MapPin } from "lucide-react";

const split = (s) => s.split("|");
export default function AreaBoard() {
  const areas = split("North Delhi|South Delhi|East Delhi|West Delhi|Central Delhi|Najafgarh|Dwarka|Rohini|Pitampura|Karol Bagh|Laxmi Nagar|Janakpuri|Mayapuri|Okhla");
  return (
    <section className={`${wrap} bg-white`}>
      <div className="grid gap-10 rounded-3xl bg-navy p-7 text-white sm:p-12 lg:grid-cols-2">
        <div>
          <h2 className={`${h2} !text-white`}>Display Rack Supply Across Delhi</h2>
          <p className="mt-4 leading-relaxed text-white/80">Arya Insulation serves retail businesses across Delhi with customised steel display rack solutions. Whether you are setting up a new store or renovating an existing retail space, we can help you select suitable rack designs and configurations.</p>
          <p className="mt-4 leading-relaxed text-white/80">Share your store location, layout and product requirements with our team to discuss the suitable display rack options and delivery arrangements.</p>
        </div>
        <div>
          <h3 className="font-bold">We cater to requirements from areas including:</h3>
          <ul className="mt-5 grid grid-cols-2 gap-3">
            {areas.map((a) => (
              <li key={a} className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold">
                <MapPin aria-hidden className="h-4 w-4 shrink-0 text-brand-400" />{a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    <div className="mt-10 flex justify-center">
<QuoteButton />
</div>
</section>
  );
}
