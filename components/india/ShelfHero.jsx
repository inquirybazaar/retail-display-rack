import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { hero, range } from "@/data/indiaPage";

export default function ShelfHero() {
  const [lead, ...rest] = hero.paragraphs;

  return (
    <section className="bg-soft pt-[108px] lg:pt-[132px]">
      <div className="section-pad">
        <nav aria-label="Breadcrumb" className="text-[13px] font-medium text-navy/60">
          <Link href="/" className="hover:text-brand">Home</Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page" className="text-navy">{hero.title}</span>
        </nav>

        <div className="mx-auto mt-8 max-w-4xl text-center">
          <h1 className="text-balance text-[clamp(34px,5.6vw,72px)] font-extrabold leading-[1.06] tracking-tight">{hero.title}</h1>
          <h2 className="mt-5 text-[clamp(18px,2.2vw,28px)] font-bold text-brand">{hero.tagline}</h2>
          <p className="mt-5 text-[16px] leading-relaxed text-navy/80 sm:text-[18px]">{lead}</p>
        </div>

        {/* the four range products standing on one shelf beam */}
        <div className="relative mx-auto mt-10 max-w-5xl">
          <ul className="grid grid-cols-2 items-end gap-x-3 sm:grid-cols-4 sm:gap-x-6">
            {range.items.map((item) => (
              <li key={item.slug} className="border-b-[10px] border-navy pb-2">
                <Link href={`/${item.slug}`} className="block rounded-t-2xl bg-white p-3 shadow-glass transition-transform duration-300 hover:-translate-y-2 motion-reduce:transform-none">
                  <img src={item.image} alt={item.name} className="aspect-square w-full object-contain" />
                </Link>
              </li>
            ))}
          </ul>
          <span aria-hidden="true" className="block h-1.5 bg-brand" />
        </div>
      </div>

      <div className="section-pad grid gap-6 py-10 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr] lg:gap-12 lg:py-14">
        {rest.map((p) => (
          <p key={p} className="text-[15.5px] leading-relaxed text-navy/80">{p}</p>
        ))}
        <div className="md:col-span-2 lg:col-span-1">
          <p className="text-[16px] font-bold leading-relaxed">{hero.cta}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/products" className="btn-navy !py-3">Explore Products</Link>
            <a href="#contact" className="btn-orange !py-3">Get a Quote <ArrowRight className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
