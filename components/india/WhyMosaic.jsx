import { why } from "@/data/indiaPage";
import Heading from "./Heading";

// one entry per reason: desktop column span and colour
const cells = [
  "lg:col-span-5 bg-navy text-white",
  "lg:col-span-4 bg-brand text-navy",
  "lg:col-span-3 bg-white",
  "lg:col-span-4 bg-white",
  "lg:col-span-8 bg-steel-100",
  "lg:col-span-5 bg-white",
  "lg:col-span-7 lg:last:col-span-7 bg-navy text-white",
];

export default function WhyMosaic() {
  return (
    <section className="bg-soft py-14 lg:py-20">
      <div className="section-pad">
        <Heading title={why.title} paragraphs={why.paragraphs} />

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
          {why.items.map(([title, text], i) => (
            <article key={title} className={`flex min-h-[200px] flex-col justify-between gap-6 rounded-[28px] p-7 sm:last:col-span-2 ${cells[i]}`}>
              <h3 className="text-[clamp(21px,2vw,30px)] font-extrabold leading-tight">{title}</h3>
              <p className="max-w-xl text-[15px] leading-relaxed opacity-85">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
