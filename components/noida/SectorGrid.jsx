"use client";
import QuoteButton from "@/components/QuoteButton";

import { handleWhatsappClick } from "@/lib/track";

const sectors = [18, 27, 29, 50, 62, 63, 65, 67, 80, 83, 125, 126, 132].map((n) => `Sector ${n}`);
const otherAreas = ["Noida Extension", "Nearby Greater Noida"];

const enquiryUrl = (area) =>
  `https://wa.me/918587901795?text=${encodeURIComponent(
    `Hi, I need display racks for my store. Location: ${area}.`
  )}`;

function Pin({ className }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 21s-7-6.2-7-11.500A7 7 0 0 1 19 9.500C19 14.800 12 21 12 21Z" />
      <circle cx="12" cy="9.500" r="2.500" />
    </svg>
  );
}

function AreaLink({ area, className }) {
  return (
    <a
      href={enquiryUrl(area)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => handleWhatsappClick({ source: "Sector list" })}
      className={`flex min-h-[48px] items-center gap-2 rounded-full px-3.5 py-2 text-[14.5px] font-semibold leading-snug transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${className}`}
    >
      <Pin className="h-4 w-4 shrink-0 text-brand" />
      {area}
    </a>
  );
}

export default function SectorGrid() {
  return (
    <section className="section-pad bg-white py-10 sm:py-14">
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <div className="flex flex-col items-start gap-4">
          <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-tight tracking-tight text-navy">
            Display Rack Supply Across Noida
          </h2>
          <p className="leading-relaxed text-gray-600">
            Arya Insulation supplies display steel racks to retail businesses across Noida. Whether you are opening a
            new store, expanding your supermarket or renovating an existing retail space, we can help you choose
            suitable rack designs and configurations.
          </p>
          <p className="leading-relaxed text-gray-600">
            Share your store location, layout and product requirements with our team to discuss suitable display rack
            options and delivery arrangements.
          </p>
          <QuoteButton className="btn-orange mt-1">
            Get a quotation
          </QuoteButton>
        </div>

        <div className="rounded-3xl bg-navy p-5 shadow-2xl sm:p-7">
          <h3 className="text-lg font-bold text-white">We cater to requirements from areas including:</h3>
          <p className="mt-1 text-sm text-white/75">Tap your area to ask us on WhatsApp.</p>

          <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {sectors.map((area, i) => (
              // On phones the last sector takes a full row, so the two wider areas pair up below it
              <li key={area} className={i === sectors.length - 1 ? "col-span-2 sm:col-span-1" : ""}>
                <AreaLink area={area} className="h-full bg-white/10 text-white hover:bg-white hover:text-navy" />
              </li>
            ))}
            {otherAreas.map((area) => (
              <li key={area}>
                <AreaLink area={area} className="h-full bg-white text-navy hover:bg-orange-50" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}