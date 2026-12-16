import { BadgeCheck, Flame, Hammer, PaintBucket, Ruler, Scissors } from "lucide-react";
import { unit } from "@/data/indiaPage";
import Heading from "./Heading";

const icons = [Scissors, Hammer, Flame, PaintBucket, BadgeCheck, Ruler];
const tilt = ["-rotate-1", "rotate-1", "rotate-[0.5deg]", "-rotate-[0.5deg]", "rotate-1", "-rotate-1"];

export default function Pegboard() {
  return (
    <section className="bg-soft py-14 lg:py-20">
      <div className="section-pad grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <Heading title={unit.title} paragraphs={unit.paragraphs} />
          <p className="mt-6 border-l-4 border-brand pl-4 text-[16px] font-semibold leading-relaxed">{unit.closing}</p>
        </div>

        <div
          className="self-start rounded-[28px] border-8 border-navy bg-white p-5 sm:p-8"
          style={{ backgroundImage: "radial-gradient(#c3cee6 3px, transparent 3.5px)", backgroundSize: "28px 28px" }}
        >
          <p className="inline-block rounded-full bg-navy px-5 py-2 text-[14px] font-bold text-white">{unit.listTitle}</p>
          <ul className="mt-8 grid gap-x-6 gap-y-9 sm:grid-cols-2">
            {unit.capabilities.map((text, i) => {
              const Icon = icons[i];
              return (
                <li key={text} className={`relative rounded-xl border border-navy/10 bg-white p-5 pt-7 shadow-glass ${tilt[i]}`}>
                  {/* hook the tag hangs from */}
                  <span aria-hidden="true" className="absolute -top-4 left-1/2 h-7 w-3 -translate-x-1/2 rounded-full border-[3px] border-navy bg-white" />
                  <Icon aria-hidden="true" className="h-7 w-7 text-brand" />
                  <p className="mt-3 text-[15px] font-semibold leading-snug">{text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
