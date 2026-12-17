import QuoteButton from "@/components/QuoteButton";
import { ghaziabad } from "@/data/ghaziabadContent";

const d = ghaziabad.areas;

// Split the areas into three "lines", five stops each
const lines = [0, 1, 2].map((n) => d.items.slice(n * 5, n * 5 + 5));

export default function AreaLedger() {
  return (
    <section className="bg-white py-14 lg:py-24">
      <div className="section-pad">
        <div className="max-w-[68ch]">
          <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-tight tracking-tight text-navy">{d.title}</h2>
          <p className="mt-4 leading-relaxed text-gray-600">{d.lead}</p>
        </div>

        <div className="mt-10 rounded-[28px] bg-steel-100 p-6 sm:p-10">
          <h3 className="text-lg font-extrabold text-navy">{d.sub}</h3>

          {/* Each column reads like a transit line, one stop per area */}
          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {lines.map((stops, n) => (
              <ol key={n} className="relative ml-2 space-y-5 border-l-4 border-navy/20 pl-6">
                {stops.map((area, i) => (
                  <li key={area} className="relative text-[17px] font-bold leading-snug text-navy">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[33px] top-1 h-3.5 w-3.5 rounded-full border-[3px] border-white ring-2 ${
                        i === 0 ? "bg-brand ring-brand" : "bg-navy ring-navy"
                      }`}
                    />
                    {area}
                  </li>
                ))}
              </ol>
            ))}
          </div>

          <p className="mt-10 border-t border-navy/15 pt-6 text-[16px] font-semibold leading-relaxed text-navy">{d.closing}</p>
        </div>
      <div className="mt-10 flex justify-center">
<QuoteButton />
</div>
</div>
    </section>
  );
}
