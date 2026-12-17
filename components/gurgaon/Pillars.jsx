import QuoteButton from "@/components/QuoteButton";
import { Cog, Flame, Hammer, PaintBucket, Ruler, ShieldCheck } from "lucide-react";
import { gurgaon } from "@/data/gurgaonContent";

const d = gurgaon.factory;

// One icon per capability, in the same order as d.specs
const icons = [Cog, Hammer, Flame, PaintBucket, ShieldCheck, Ruler];

export default function Pillars() {
  const [lead, ...rest] = d.paras;

  return (
    <section className="bg-slate-50 py-16 sm:py-20 lg:py-24">
      <div className="section-pad">
        {/* Intro: title on the left, lead paragraph stands out from the rest */}
        <div className="grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div>
            <span aria-hidden="true" className="block h-1.5 w-14 rounded bg-brand" />
            <h2 className="mt-5 text-[clamp(28px,3vw,40px)] font-extrabold leading-tight tracking-tight text-navy">
              {d.title}
            </h2>
          </div>
          <div className="space-y-4 leading-relaxed text-gray-600">
            <p className="text-[17px] font-semibold leading-relaxed text-navy sm:text-[18px]">{lead}</p>
            {rest.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        {/* Sub heading with a rule running to the edge */}
        <div className="mt-14 flex items-center gap-4">
          <h3 className="shrink-0 text-lg font-extrabold text-navy">{d.sub}</h3>
          <span aria-hidden="true" className="h-px flex-1 bg-navy/15" />
        </div>

        <ul className="relative mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
          {/* Line threading through the icons on wide screens */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[8%] right-[8%] top-[88px] hidden border-t-2 border-dashed border-navy/20 xl:block"
          />

          {d.specs.map((s, i) => {
            const Icon = icons[i % icons.length];
            const dark = i % 2 === 1;

            return (
              <li
                key={s}
                className="group relative flex min-h-[220px] flex-col items-center rounded-t-full rounded-b-2xl border-b-4 border-transparent bg-white px-4 pb-6 pt-8 text-center shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-brand hover:shadow-glass"
              >
                <span
                  aria-hidden="true"
                  className={`relative grid h-14 w-14 place-items-center rounded-full text-white ring-8 ring-white transition-transform duration-300 group-hover:scale-110 ${
                    dark ? "bg-navy" : "bg-brand"
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </span>

                <span aria-hidden="true" className="mt-4 text-xs font-extrabold tracking-[0.18em] text-navy/30">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-2 text-[15.5px] font-bold leading-snug text-navy">{s}</span>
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