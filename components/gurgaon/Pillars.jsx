import { gurgaon } from "@/data/gurgaonContent";

const d = gurgaon.factory;

export default function Pillars() {
  return (
    <section className="section-pad py-16 sm:py-20 bg-slate-50">
      <div className="grid gap-10 lg:grid-cols-[2fr_3fr]">
        <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-tight tracking-tight text-navy">{d.title}</h2>
        <div className="space-y-4 leading-relaxed text-gray-600">{d.paras.map((p) => <p key={p}>{p}</p>)}</div>
      </div>
      <h3 className="mt-12 font-bold text-navy">{d.sub}</h3>
      <ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {d.specs.map((s, i) => (
          <li key={s} className="flex min-h-[190px] flex-col justify-between rounded-t-full rounded-b-2xl bg-white px-5 pb-6 pt-8 text-center shadow-sm">
            <span aria-hidden className={`mx-auto h-12 w-12 rounded-full ${i % 2 ? "bg-navy" : "bg-brand"}`} />
            <span className="mt-4 font-bold text-navy">{s}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
