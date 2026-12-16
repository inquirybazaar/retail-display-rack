import Image from "next/image";
import { Check } from "lucide-react";
import { unit } from "@/data/indiaPage";
import Heading from "./Heading";

// Installation photos from the site gallery
const photos = [
  { src: "/gallery/5_2.jpeg", alt: "Aisles of white and green gondola racks installed in a supermarket", box: "col-span-2 aspect-[16/10]" },
  { src: "/gallery/16.jpeg", alt: "Blue and white wall display rack with five shelf levels", box: "aspect-[4/3]" },
  { src: "/gallery/4_2.jpeg", alt: "Black double-sided gondola racks installed in a store", box: "aspect-[4/3]" },
];

export default function ManufacturingUnit() {
  const [first, ...others] = unit.paragraphs;

  return (
    <section className="bg-soft py-14 lg:py-20">
      <div className="section-pad">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
          <Heading title={unit.title} />
          <div className="space-y-4 text-[16px] leading-relaxed text-navy/80">
            <p className="text-[18px] font-semibold text-navy">{first}</p>
            {others.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div className="grid grid-cols-2 content-start gap-3">
            {photos.map((p) => (
              <div key={p.src} className={`relative overflow-hidden rounded-2xl ${p.box}`}>
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
            ))}
          </div>

          <div className="flex flex-col">
            <h3 className="border-b-2 border-navy pb-4 text-xl font-extrabold">{unit.listTitle}</h3>
            <ul>
              {unit.capabilities.map((text) => (
                <li key={text} className="flex items-start gap-4 border-b border-navy/15 py-4 text-[16px] font-medium leading-relaxed">
                  <Check aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-brand" strokeWidth={3} />
                  {text}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[15px] leading-relaxed text-navy/80">{unit.closing}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
