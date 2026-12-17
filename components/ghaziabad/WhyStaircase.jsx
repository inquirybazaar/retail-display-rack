import QuoteButton from "@/components/QuoteButton";
import { Factory, IndianRupee, Ruler, ShieldCheck, Truck } from "lucide-react";
import { ghaziabad } from "@/data/ghaziabadContent";

const d = ghaziabad.why;
const icons = [ShieldCheck, Ruler, IndianRupee, Factory, Truck];

export default function WhyStaircase() {
  return (
    <section className="overflow-hidden bg-steel-100 py-14 lg:py-24">
      <div className="section-pad">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-tight tracking-tight text-navy">{d.title}</h2>
            <h3 className="mt-3 text-xl font-bold leading-snug text-brand">{d.sub}</h3>
          </div>
          <p className="leading-relaxed text-gray-700">{d.lead}</p>
        </div>

        <h4 className="mt-12 text-sm font-bold uppercase tracking-[0.18em] text-navy">{d.label}</h4>

        {/* Cards climb one step each on desktop */}
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:items-start lg:pb-2">
          {d.items.map(([name, text], i) => {
            const Icon = icons[i];
            return (
              <li
                key={name}
                className="overflow-hidden rounded-2xl bg-white shadow-glass lg:[margin-top:var(--drop)]"
                style={{ "--drop": `${(d.items.length - 1 - i) * 28}px` }}
              >
                <div className={`flex items-center justify-between px-5 py-4 ${i === d.items.length - 1 ? "bg-brand" : "bg-navy"}`}>
                  <Icon aria-hidden="true" className="h-7 w-7 text-white" />
                  <span aria-hidden="true" className="text-sm font-bold text-white/60">{`0${i + 1}`}</span>
                </div>
                <div className="p-5">
                  <p className="text-[17px] font-extrabold leading-snug text-navy">{name}</p>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-gray-600">{text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      <div className="mt-10 flex justify-center">
<QuoteButton />
</div>
</div>
    </section>
  );
}
