import { gurgaon } from "@/data/gurgaonContent";

const d = gurgaon.cta;

export default function ActionBand() {
  return (
    <section className="section-pad py-16 sm:py-20 bg-brand text-navy">
      <div className="grid items-center gap-8 lg:grid-cols-[3fr_1fr]">
        <div>
          <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-tight">{d.title}</h2>
          {d.paras.map((p) => <p key={p} className="mt-4 max-w-[75ch] font-medium">{p}</p>)}
        </div>
        <div className="flex flex-col gap-3 text-center font-bold">
          <a href="#gurgaon-quote" className="rounded-full bg-navy px-6 py-4 text-white">{d.button}</a>
          <a href="tel:+918587901795" className="rounded-full bg-white px-6 py-3">Call +91 8587901795</a>
          <a href="https://wa.me/918587901795" target="_blank" rel="noopener noreferrer" className="rounded-full bg-white px-6 py-3">WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
