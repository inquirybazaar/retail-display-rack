import QuoteButton from "@/components/QuoteButton";

export default function ContactSplit() {
  return (
    <section className="relative w-full overflow-hidden px-16 text-white sm:py-12 bg-white">
      <div className="grid overflow-hidden rounded-xl shadow-glass lg:grid-cols-[3fr_2fr]">
        <div className="bg-navy p-8 text-white sm:p-12">
          <h2 className="text-[clamp(26px,3vw,38px)] font-extrabold leading-tight">Need the Right Display Rack for Your Store?</h2>
          <p className="mt-4 text-white/85">Looking for a reliable display steel rack manufacturer for your business in Noida? Arya Insulation provides retail display racks, supermarket racks, grocery racks, garment stands, counters and other store fixtures.</p>
          <p className="mt-3 text-white/85">Share your requirements with our team and get assistance in selecting the right display rack for your business.</p>
        </div>
        <div className="flex flex-col justify-center gap-4 bg-white p-8">
          <QuoteButton className="btn-orange justify-center">Get Custom Display Racks for Your Store</QuoteButton>
          <a href="tel:+918587901795" className="rounded-lg border-2 border-navy p-3 text-center font-bold bg-[#e82f17] text-white">Call +91 8587901795</a>
          <a href="https://wa.me/918587901795" target="_blank" rel="noopener noreferrer" className="rounded-lg border-2 border-navy p-3 text-center font-bold bg-[#25d366] text-white">WhatsApp</a>
          <a href="mailto:aryaindustry36@gmail.com" className="break-all text-center font-semibold text-navy underline">aryaindustry36@gmail.com</a>
        </div>
      </div>
    </section>
  );
}
