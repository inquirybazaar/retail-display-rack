import QuoteButton from "@/components/QuoteButton";
import { Check } from "lucide-react";
import { ghaziabad } from "@/data/ghaziabadContent";

const d = ghaziabad.factory;

export default function FactorySheet() {
  return (
    <section className="bg-soft py-14 lg:py-24">
      <div className="section-pad grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-tight tracking-tight text-navy">{d.title}</h2>
          <div className="mt-6 space-y-4 leading-relaxed text-gray-600">
            {d.paras.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mt-8 border-l-4 border-brand bg-white/70 py-4 pl-5 pr-4 text-[17px] font-semibold leading-relaxed text-navy">
            {d.closing}
          </p>
        </div>

        {/* Spec sheet on a drafting grid */}
        <div
          className="self-start rounded-3xl border-2 border-navy bg-white p-6 shadow-glass sm:p-9"
          style={{
            backgroundImage: "radial-gradient(rgba(15,37,87,0.12) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        >
          <h3 className="inline-block bg-navy px-4 py-2 text-[15px] font-bold text-white">{d.sub}</h3>
          <ul className="mt-6">
            {d.specs.map((s) => (
              <li key={s} className="flex items-end gap-3 py-3.5">
                <span className="bg-white pr-2 text-[16px] font-semibold text-navy">{s}</span>
                <span aria-hidden="true" className="mb-1.5 min-w-6 flex-1 border-b-2 border-dotted border-navy/30" />
                <span aria-hidden="true" className="mb-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-white">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      <div className="mt-10 flex justify-center lg:col-span-2">
<QuoteButton />
</div>
</div>
    </section>
  );
}
