import QuoteButton from "@/components/QuoteButton";
import { gurgaon } from "@/data/gurgaonContent";

const d = gurgaon.categories;

export default function CategoryAccordion() {
  return (
    <section className="section-pad py-16 sm:py-20 bg-white">
      <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-tight tracking-tight text-navy">{d.title}</h2>
      <p className="mt-4 max-w-[68ch] leading-relaxed text-gray-600">{d.lead}</p>
      <div className="mt-10 gap-4 lg:columns-2">
        {d.items.map(([name, text], i) => (
          <details key={name} open={i < 2} className="group mb-4 break-inside-avoid rounded-2xl border border-gray-200 open:border-navy open:bg-slate-50">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 [&::-webkit-details-marker]:hidden">
              <h3 className="font-bold text-navy">{name}</h3>
              <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-navy text-xl text-white transition group-open:rotate-45">+</span>
            </summary>
            <p className="px-5 pb-5 text-gray-600">{text}</p>
          </details>
        ))}
      </div>
    <div className="mt-10 flex justify-center">
<QuoteButton />
</div>
</section>
  );
}
