import QuoteButton from "@/components/QuoteButton";
import { ghaziabad } from "@/data/ghaziabadContent";

const d = ghaziabad.steps;
const last = d.items.length - 1;

// Arrow-shaped header (desktop): flat on the first step, notched on the others
const arrow = "lg:[clip-path:polygon(0_0,calc(100%_-_26px)_0,100%_50%,calc(100%_-_26px)_100%,0_100%,26px_50%)]";
const arrowFirst = "lg:[clip-path:polygon(0_0,calc(100%_-_26px)_0,100%_50%,calc(100%_-_26px)_100%,0_100%)]";

export default function PipelineSteps() {
  return (
    <section className="bg-soft py-14 lg:py-24">
      <div className="section-pad">
        <div className="mx-auto max-w-[62ch] text-center">
          <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-tight tracking-tight text-navy">{d.title}</h2>
          <p className="mt-4 leading-relaxed text-gray-600">{d.lead}</p>
        </div>

        <ol className="mt-12 grid gap-8 lg:grid-cols-4 lg:gap-0">
          {d.items.map(([title, text, list], i) => (
            <li key={title} className="flex flex-col">
              <div
                className={`flex min-h-[96px] flex-col justify-center rounded-2xl px-6 py-4 text-white lg:rounded-none lg:px-10 ${
                  i === last ? "bg-brand" : "bg-navy"
                } ${i === 0 ? arrowFirst : arrow} ${i === 0 ? "lg:rounded-l-2xl" : "lg:-ml-[26px] lg:pl-12"}`}
              >
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/70">Step {i + 1}</span>
                <h3 className="mt-1 text-[17px] font-extrabold leading-snug">{title}</h3>
              </div>

              <div className={`flex-1 px-2 pt-6 lg:px-7 ${i < last ? "lg:border-r lg:border-dashed lg:border-navy/25" : ""}`}>
                <p className="text-[15px] leading-relaxed text-gray-700">{text}</p>
                <ul className="mt-5 space-y-2.5 border-t border-navy/15 pt-5">
                  {list.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[14.5px] font-semibold leading-snug text-navy">
                      <span aria-hidden="true" className="mt-[7px] h-2 w-2 shrink-0 rotate-45 bg-brand" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      <div className="mt-10 flex justify-center">
<QuoteButton />
</div>
</div>
    </section>
  );
}
