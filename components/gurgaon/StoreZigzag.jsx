import QuoteButton from "@/components/QuoteButton";
import { gurgaon } from "@/data/gurgaonContent";

const d = gurgaon.stores;
const images = ["/images/industries/store_display_racks.webp", "/images/industries/garments_o.webp", "/images/industries/multi.webp", "/images/industries/elec.webp", "/products/two-way-garment-retail-display-stand.webp", "/products/onion_potato.webp"];

export default function StoreZigzag() {
  return (
    <section className="section-pad py-16 sm:py-20 bg-white">
      <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-tight tracking-tight text-navy">{d.title}</h2>
      <p className="mt-4 max-w-[68ch] leading-relaxed text-gray-600">{d.lead}</p>
      <div className="mt-10 grid gap-x-8 gap-y-8 xl:grid-cols-2">
        {d.items.map(([name, text], i) => (
          <article key={name} className={`flex flex-col items-center gap-6 sm:flex-row ${i % 2 ? "sm:flex-row-reverse" : ""}`}>
            <img src={images[i]} alt={name} loading="lazy" className="h-44 w-full shrink-0 rounded-[2rem] object-cover sm:w-52" />
            <div>
              <h3 className="text-lg font-extrabold text-navy">{name}</h3>
              <p className="mt-2 text-gray-600">{text}</p>
            </div>
          </article>
        ))}
      </div>
    <div className="mt-10 flex justify-center">
<QuoteButton />
</div>
</section>
  );
}
