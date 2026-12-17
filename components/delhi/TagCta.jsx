import QuoteButton from "@/components/QuoteButton";
import { wrap, h2, lead } from "./sectionStyles";

export default function TagCta() {
  return (
    <section className={`${wrap} bg-steel-100 text-center`}>
      <h2 className={`${h2} mx-auto after:mx-auto`}>Need the Right Display Rack for Your Store?</h2>
      <p className={`${lead} mx-auto`}>In search of an efficient display steel rack manufacturer in Delhi? Arya Insulation can offer you all kinds of retail display racks, super market racks, grocery racks, clothing stand, counters &amp; many more.</p>
      <p className={`${lead} mx-auto`}>Discuss your requirements with our team and we'll help you choose the appropriate display rack.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <QuoteButton className="btn-orange">Get Custom Display Racks for Your Store</QuoteButton>
        <a href="tel:+918587901795" className="rounded-full border-2 border-navy px-6 py-3 font-bold text-navy">Call +91 8587901795</a>
        <a href="https://wa.me/918587901795" target="_blank" rel="noopener noreferrer" className="rounded-full border-2 border-navy px-6 py-3 font-bold text-navy">WhatsApp</a>
      </div>
    </section>
  );
}
