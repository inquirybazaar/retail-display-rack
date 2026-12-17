import QuoteButton from "@/components/QuoteButton";
import { gurgaon } from "@/data/gurgaonContent";

const d = gurgaon.why;

export default function WhyColumns() {
  return (
    <section className="section-pad py-16 sm:py-20 bg-navy text-white">
      <h2 className="text-center text-[clamp(28px,3vw,40px)] font-extrabold">{d.title}</h2>
      <h3 className="mt-3 text-center text-xl font-bold text-brand-400">{d.sub}</h3>
      <p className="mx-auto mt-4 max-w-[70ch] text-center text-white/80">{d.lead}</p>
      <h4 className="mt-12 text-center font-bold">{d.label}</h4>
      <ul className="mt-6 grid divide-y divide-white/20 border-y border-white/20 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
        {d.items.map(([name, text]) => (
          <li key={name} className="px-5 py-8 text-center">
            <p className="text-lg font-bold">{name}</p>
            <p className="mt-3 text-sm leading-relaxed text-white/75">{text}</p>
          </li>
        ))}
      </ul>
    <div className="mt-10 flex justify-center">
<QuoteButton />
</div>
</section>
  );
}
