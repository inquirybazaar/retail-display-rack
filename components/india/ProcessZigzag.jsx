import QuoteButton from "@/components/QuoteButton";
import { MessageSquare, PenTool, Truck, Wrench } from "lucide-react";
import { process } from "@/data/indiaPage";
import Heading from "./Heading";

const icons = [MessageSquare, PenTool, Wrench, Truck];

export default function ProcessZigzag() {
  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="section-pad">
        <Heading title={process.title} paragraphs={[process.intro]} center />

        <ol className="relative mx-auto mt-12 max-w-5xl">
          {/* upright running through the steps */}
          <span aria-hidden="true" className="absolute bottom-0 left-6 top-0 w-1.5 -translate-x-1/2 rounded bg-navy md:left-1/2" />
          {process.steps.map(([title, ...text], i) => {
            const Icon = icons[i];
            const right = i % 2 === 1;
            return (
              <li key={title} className="relative pb-10 pl-20 last:pb-0 md:grid md:grid-cols-2 md:gap-24 md:pl-0">
                <span aria-hidden="true" className="absolute left-6 top-0 grid h-12 w-12 -translate-x-1/2 place-items-center rounded-full bg-brand text-white ring-8 ring-white md:left-1/2">
                  <Icon className="h-5 w-5" />
                </span>
                <div className={right ? "md:col-start-2" : "md:text-right"}>
                  <h3 className="text-xl font-extrabold sm:text-2xl">
                    <span className="block text-sm font-bold text-brand">Step {i + 1}</span>
                    {title}
                  </h3>
                  {text.map((p) => (
                    <p key={p} className="mt-3 text-[15px] leading-relaxed text-navy/75">{p}</p>
                  ))}
                </div>
              </li>
            );
          })}
        </ol>
      <div className="mt-10 flex justify-center">
<QuoteButton />
</div>
</div>
    </section>
  );
}
