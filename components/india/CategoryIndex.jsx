import QuoteButton from "@/components/QuoteButton";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories } from "@/data/indiaPage";
import Heading from "./Heading";

export default function CategoryIndex() {
  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="section-pad">
        <Heading title={categories.title} paragraphs={categories.paragraphs} center />

        <ol className="mt-12 grid gap-x-16 lg:grid-cols-2">
          {categories.items.map((c, i) => (
            <li key={c.slug} className="group flex gap-4 border-t border-navy/15 py-6 sm:gap-6">
              <Link href={`/${c.slug}`} tabIndex={-1} aria-hidden="true" className="h-20 w-20 shrink-0 overflow-hidden rounded-full border-4 border-steel-100 bg-white transition-colors group-hover:border-brand sm:h-28 sm:w-28">
                <img src={c.image} alt="" loading="lazy" className="h-full w-full object-contain p-2" />
              </Link>
              <div className="min-w-0">
                <h3 className="text-lg font-extrabold leading-snug sm:text-xl">
                  <span className="text-brand">{i + 1}. </span>
                  <Link href={`/${c.slug}`} className="hover:text-brand">{c.name}</Link>
                </h3>
                {c.text.map((p) => (
                  <p key={p} className="mt-2 text-[14.5px] leading-relaxed text-navy/75">{p}</p>
                ))}
                <Link href={`/${c.slug}`} aria-label={`View ${c.name}`} className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-navy hover:text-brand">
                  View racks <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-6 text-center text-[16px] font-bold">
          <Link href="/products" className="underline decoration-brand decoration-2 underline-offset-4 hover:text-brand">{categories.cta}</Link>
        </p>
      <div className="mt-10 flex justify-center">
<QuoteButton />
</div>
</div>
    </section>
  );
}
