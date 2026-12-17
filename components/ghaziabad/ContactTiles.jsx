"use client";
import QuoteButton from "@/components/QuoteButton";

import { Mail, MessageCircle, Phone } from "lucide-react";
import { handleWhatsappClick } from "@/lib/track";
import { ghaziabad } from "@/data/ghaziabadContent";

const d = ghaziabad.cta;

export default function ContactTiles() {
  const tiles = [
    { label: "Call", value: "+91 8587901795", href: "tel:+918587901795", Icon: Phone },
    {
      label: "WhatsApp",
      value: "+91 8587901795",
      href: "https://wa.me/918587901795",
      Icon: MessageCircle,
      external: true,
      onClick: () => handleWhatsappClick({ source: "Ghaziabad closing section" }),
    },
    { label: "Email", value: "aryaindustry36@gmail.com", href: "mailto:aryaindustry36@gmail.com", Icon: Mail },
  ];

  return (
    <section className="border-t-4 border-brand bg-gradient-to-b from-steel-100 to-white py-14 lg:py-24">
      <div className="section-pad">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-[clamp(30px,4vw,50px)] font-extrabold leading-[1.1] tracking-tight text-navy">{d.title}</h2>
          <div className="mt-6 space-y-4 text-[16.5px] leading-relaxed text-gray-700">
            {d.paras.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <QuoteButton className="btn-orange mt-8">
            {d.button}
          </QuoteButton>
        </div>

        <ul className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-3">
          {tiles.map(({ label, value, href, Icon, external, onClick }) => (
            <li key={label}>
              <a
                href={href}
                onClick={onClick}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex h-full flex-col items-center gap-2 rounded-2xl border-2 border-navy/15 bg-white px-5 py-6 text-center transition hover:-translate-y-1 hover:border-brand hover:shadow-glass"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-navy text-white transition-colors group-hover:bg-brand">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand">{label}</span>
                <span className="break-all text-[15px] font-bold text-navy">{value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
