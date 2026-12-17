import QuoteButton from "@/components/QuoteButton";
import Image from "next/image";
import {
  Check,
  Cog,
  Flame,
  PaintRoller,
  Ruler,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import { unit } from "@/data/indiaPage";
import Heading from "./Heading";

// Installation photos from the site gallery
const photos = [
  { src: "/gallery/5_2.jpeg", alt: "Aisles of white and green gondola racks installed in a supermarket", box: "col-span-2 aspect-[16/11]" },
  { src: "/gallery/16.jpeg", alt: "Blue and white wall display rack with five shelf levels", box: "aspect-[4/3]" },
  { src: "/gallery/4_2.jpeg", alt: "Black double-sided gondola racks installed in a store", box: "aspect-[4/3]" },
];

const process = ["Stamping", "Forming", "Joining", "Painting", "Powder coating"];

// Same order as unit.capabilities
const icons = [Cog, Ruler, Flame, PaintRoller, ShieldCheck, SlidersHorizontal];

export default function ManufacturingUnit() {
  const [first, ...others] = unit.paragraphs;

  return (
    <section className="bg-soft py-14 lg:py-24">
      <div className="section-pad">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <Heading title={unit.title} />
          <div className="space-y-4 text-[16px] leading-relaxed text-navy/70">
            <p className="text-[18px] font-semibold leading-relaxed text-navy">{first}</p>
            {others.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        {/* Process strip */}
        <ol className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {process.map((step, i) => (
            <li key={step} className="rounded-2xl border-t-4 border-orange-500 bg-white p-4 shadow-sm">
              <span className="text-sm font-extrabold text-orange-500">0{i + 1}</span>
              <p className="mt-1 text-[16px] font-bold text-navy">{step}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Photos */}
          <div className="grid grid-cols-2 content-start gap-3 lg:sticky lg:top-24 lg:self-start">
            {photos.map((p) => (
              <div key={p.src} className={`group relative overflow-hidden rounded-2xl shadow-md ${p.box}`}>
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>

          {/* Capabilities */}
          <div>
            <h3 className="text-2xl font-extrabold text-navy">{unit.listTitle}</h3>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {unit.capabilities.map((text, i) => {
                const Icon = icons[i] ?? Check;
                return (
                  <li
                    key={text}
                    className="group rounded-2xl border border-navy/10 bg-white p-5 transition hover:-translate-y-1 hover:border-orange-500 hover:shadow-lg"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600 transition group-hover:bg-orange-500 group-hover:text-white">
                      <Icon aria-hidden="true" className="h-6 w-6" />
                    </span>
                    <p className="mt-4 text-[15px] font-semibold leading-relaxed text-navy">{text}</p>
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 rounded-2xl bg-navy p-6 text-[15px] leading-relaxed text-white">
              {unit.closing}
            </p>
          </div>
        </div>
      <div className="mt-10 flex justify-center">
<QuoteButton />
</div>
</div>
    </section>
  );
}