import QuoteButton from "@/components/QuoteButton";
import { wrap, h2, lead } from "./sectionStyles";

export default function WhyShelves() {
  const rows = [
    ["Quality-Tested Products", "Racks are checked for strength, finish and rust resistance."],
    ["Customisable Designs", "Rack dimensions, shelf counts and configurations can be planned according to your requirements."],
    ["Competitive Pricing", "Get an itemised quotation based on your selected rack specifications."],
    ["In-House Manufacturing", "Production processes include punching, bending, welding and powder coating."],
    ["Pan-India Supply", "We supply display rack solutions to Delhi and other locations across India."],
  ];
  return (
    <section className={`${wrap} bg-steel-100`}>
      <h2 className={h2}>Why Choose Arya Insulation?</h2>
      <h3 className="mt-4 text-xl font-bold text-navy">Your Trusted Display Steel Rack Manufacturer in Delhi</h3>
      <p className={lead}>Established in 2011, Arya Insulation manufactures retail display racks with a focus on durability, customisation and practical store layouts. We aim to provide suitable display solutions for businesses of different sizes and retail categories.</p>
      <h4 className="mt-10 font-bold text-navy">Why businesses choose us:</h4>
      <dl className="mt-4 grid gap-5 md:grid-cols-6">
        {rows.map(([t, d], i) => (
          <div key={t} className={`rounded-2xl p-6 shadow-sm ${i < 2 ? "bg-navy text-white md:col-span-3" : "bg-white text-navy md:col-span-2"}`}>
            <dt className="text-lg font-bold">{t}</dt>
            <dd className={`mt-2 leading-relaxed ${i < 2 ? "text-white/80" : "text-gray-600"}`}>{d}</dd>
          </div>
        ))}
      </dl>
    <div className="mt-10 flex justify-center">
<QuoteButton />
</div>
</section>
  );
}
