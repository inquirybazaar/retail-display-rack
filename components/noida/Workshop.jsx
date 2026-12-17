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
    <section className="section-pad py-16 sm:py-20 bg-steel-100">
      <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-tight tracking-tight text-navy max-w-[24ch]">Display Steel Racks Manufactured for Noida Retail Stores</h2>
      <div className="mt-6 grid gap-6 leading-relaxed text-gray-600 lg:grid-cols-3">
        <p>Arya Insulation is a Delhi based company which produces steel shelves for point of sale – for companies both in Noida as well as other locations across India. Founded in 2011, we produce shelving for a range of different outlets including super markets, convenience stores, malls, clothing stores and business premises.</p>
        <p>Within our factory we perform processes such as cutting, forming, soldering and (powder coating). We design, and provide, effective shelving solutions with long lasting quality.</p>
        <p>Whether you are setting up a new retail outlet in Noida or upgrading an existing store, we can help you select suitable display rack configurations.</p>
      </div>
      <h3 className="mt-10 font-bold text-navy">Our manufacturing facilities and capabilities include:</h3>
      <ol className="mt-4 grid overflow-hidden rounded-xl bg-navy text-white sm:grid-cols-2 lg:grid-cols-3">
        {specs.map((s, i) => (
          <li key={s} className="flex items-center gap-4 border-b border-r border-white/15 p-6">
            <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-brand font-bold">{i + 1}</span>
            <span className="font-semibold">{s}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
