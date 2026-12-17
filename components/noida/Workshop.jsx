import QuoteButton from "@/components/QuoteButton";
const specs = [
  "CRC turret punch press",
  "NC press brakes",
  "In-house welding shop",
  "Tank phosphating and powder coating",
  "Strength and rust-resistance testing",
  "Custom rack sizes for different store layouts"
];

export default function Workshop() {
  return (
    <section className="section-pad bg-steel-100 py-16 sm:py-24">
      <div className="grid items-center gap-3 lg:grid-cols-[1.3fr_1fr] lg:gap-10">
        <div>
          <div aria-hidden="true" className="mb-5 h-1.5 w-16 rounded-full bg-brand" />
          <h2 className="text-[clamp(26px,3.2vw,42px)] font-extrabold leading-[1.15] tracking-tight text-navy">
            Display Steel Racks{" "}
            <span className="text-orange-400">Manufactured for Noida Retail Stores</span>
          </h2>
        </div>
        <div className="max-w-[65ch] space-y-5 leading-relaxed text-gray-600">
          <p className="text-lg text-gray-700">
            Arya Insulation is a Delhi based company which produces steel shelves for point of sale – for companies both in Noida as well as other locations across India. Founded in 2011, we produce shelving for a range of different outlets including super markets, convenience stores, malls, clothing stores and business premises.
          </p>
        </div>
      </div>

      <div className="mt-12 rounded-2xl bg-navy p-6 text-white sm:p-10">
        <h3 className="text-xl font-bold">Our manufacturing facilities and capabilities include:</h3>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {specs.map((s, i) => (
            <li key={s} className="flex items-center gap-4 rounded-xl border border-white/15 bg-white/5 p-5">
              <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-brand font-bold">
                {i + 1}
              </span>
              <span className="font-semibold">{s}</span>
            </li>
          ))}
        </ol>
      </div>
    <div className="mt-10 flex justify-center">
<QuoteButton />
</div>
</section>
  );
}
