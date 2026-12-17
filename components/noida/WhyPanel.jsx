import QuoteButton from "@/components/QuoteButton";
const rows = [
  [
    "Quality-Tested Products",
    "Racks are checked for strength, finish and rust resistance."
  ],
  [
    "Customisable Designs",
    "Rack dimensions, shelf counts and configurations can be planned according to your requirements."
  ],
  [
    "Competitive Pricing",
    "Get an itemised quotation based on your selected rack specifications."
  ],
  [
    "In-House Manufacturing",
    "Production processes include punching, bending, welding and powder coating."
  ],
  [
    "Pan-India Supply",
    "We supply display rack solutions to Noida and other locations across India."
  ]
];

export default function WhyPanel() {
  return (
    <section className="section-pad py-16 sm:py-20 grid gap-8 bg-steel-100 lg:grid-cols-[2fr_3fr]">
      <div className="self-start rounded-xl bg-navy p-8 text-white lg:sticky lg:top-24">
        <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-tight">Why Choose Arya Insulation?</h2>
        <h3 className="mt-5 border-l-4 border-brand pl-4 text-lg font-bold">Your Trusted Display Steel Rack Manufacturer for Noida</h3>
        <p className="mt-5 leading-relaxed text-white/80">Established in 2011, Arya Insulation manufactures retail display racks with a focus on durability, customisation and practical store layouts. We work with businesses looking for reliable display solutions for different retail categories.</p>
      </div>
      <div>
        <h4 className="font-bold text-navy">Why businesses choose us:</h4>
        <ul className="mt-4 space-y-4">
          {rows.map(([t, x]) => (
            <li key={t} className="flex gap-4 rounded-xl bg-white p-6 shadow-sm">
              <span aria-hidden className="font-extrabold text-brand">✓</span>
              <div><p className="font-bold text-navy">{t}</p><p className="mt-1 text-gray-600">{x}</p></div>
            </li>
          ))}
        </ul>
      </div>
    <div className="flex justify-center lg:col-span-2">
<QuoteButton />
</div>
</section>
  );
}
