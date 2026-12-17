"use client";

import { useState } from "react";
import axios from "axios";
import { handleWhatsappClick } from "@/lib/track";

const points = [
  "Customised rack sizes and shelf counts",
  "In-house manufacturing",
  "Quality-tested products",
  "Pan-India supply",
];

const shopTypes = [
  "Garment / boutique",
  "Cosmetics & gift shop",
  "Footwear store",
  "Pharmacy / medical store",
  "Grocery / kirana store",
  "Other retail shop",
];

// [id, label, type, state key]
const fields = [
  ["n-name", "Name", "text", "name"],
  ["n-phone", "Mobile / WhatsApp number", "tel", "phone"],
  ["n-sector", "Sector / market", "text", "sector"],
  ["n-date", "Planned opening", "date", "date"],
];

const initialFormData = { name: "", phone: "", sector: "", date: "", type: "" };

const validateField = (name, value) => {
  const v = value.trim();
  switch (name) {
    case "name":
      if (!v) return "Please enter your name.";
      if (v.length < 2) return "Name is too short.";
      return "";
    case "phone":
      if (!v) return "Please enter your phone number.";
      if (!/^\d+$/.test(v)) return "Use digits only.";
      if (v.length !== 10) return "Phone number must be exactly 10 digits.";
      if (!/^[6-9]/.test(v)) return "Mobile number must start with 6, 7, 8 or 9.";
      return "";
    case "type":
      return v ? "" : "Please select your type of shop.";
    default:
      return "";
  }
};

// Same order as on screen, so focus jumps to the first problem
const REQUIRED = ["type", "name", "phone"];

/* ---------- Rack drawing ---------- */

// Shelf layout for each shop type. y = shelf height, goods = [width, height] pattern
const layouts = {
  "Garment / boutique": {
    shelves: [{ y: 62, goods: [[46, 22], [46, 30], [46, 18]] }, { y: 270, goods: [[58, 34]] }],
    rail: 92,
  },
  "Cosmetics & gift shop": {
    shelves: [62, 104, 146, 188, 230, 270].map((y, i) => ({
      y,
      goods: i % 2 ? [[10, 26], [10, 20], [22, 15]] : [[14, 18], [8, 30], [14, 18]],
      round: 4,
    })),
  },
  "Footwear store": {
    shelves: [78, 126, 174, 222, 270].map((y) => ({ y, goods: [[36, 14]], round: 7 })),
    tilt: true,
  },
  "Pharmacy / medical store": {
    shelves: [54, 90, 126, 162, 198, 234, 270].map((y) => ({ y, goods: [[18, 22], [18, 22], [12, 26]] })),
  },
  "Grocery / kirana store": {
    shelves: [
      { y: 72, goods: [[22, 34]], round: 6 },
      { y: 134, goods: [[30, 40], [20, 30]] },
      { y: 200, goods: [[26, 44]], round: 8 },
      { y: 270, goods: [[50, 48]], round: 12 },
    ],
  },
  "Other retail shop": {
    shelves: [72, 138, 204, 270].map((y) => ({ y, goods: [[34, 30], [24, 42]] })),
  },
};

const emptyRack = { shelves: [72, 138, 204, 270].map((y) => ({ y, goods: [] })) };

function placeGoods(pattern, start, end) {
  const items = [];
  if (!pattern.length) return items;
  let x = start;
  for (let i = 0; ; i++) {
    const [w, h] = pattern[i % pattern.length];
    if (x + w > end) return items;
    items.push({ x, w, h, accent: i % 4 === 1 });
    x += w + 6;
  }
}

function Rack({ type }) {
  const layout = layouts[type] || emptyRack;
  const bays = [[30, 170], [190, 330]];

  return (
    <svg
      viewBox="0 0 360 300"
      role="img"
      aria-label={type ? `Illustrative rack layout for ${type}` : "Empty steel display rack"}
      className="h-auto w-full max-w-[240px]"
    >
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .rack-goods { animation: rack-settle .35s ease-out; }
        }
        @keyframes rack-settle { from { opacity: 0; transform: translateY(-8px); } }
      `}</style>

      {/* Slotted uprights */}
      {[18, 175, 332].map((x) => (
        <g key={x}>
          <rect x={x} y="14" width="10" height="274" className="fill-navy" />
          {Array.from({ length: 22 }, (_, i) => (
            <rect key={i} x={x + 3.5} y={22 + i * 12} width="3" height="6" rx="1" className="fill-white" />
          ))}
          <rect x={x - 4} y="288" width="18" height="4" className="fill-navy" />
        </g>
      ))}

      <g key={type} className="rack-goods">
        {bays.map(([start, end]) => (
          <g key={start}>
            {layout.shelves.map(({ y, goods, round = 2 }) => (
              <g key={y} transform={layout.tilt ? `rotate(-6 ${(start + end) / 2} ${y})` : undefined}>
                {placeGoods(goods, start + 4, end - 2).map((g) => (
                  <rect
                    key={g.x}
                    x={g.x}
                    y={y - g.h}
                    width={g.w}
                    height={g.h}
                    rx={round}
                    strokeWidth="1.5"
                    className={`stroke-navy ${g.accent ? "fill-brand" : "fill-white"}`}
                  />
                ))}
                <rect x={start - 2} y={y} width={end - start + 9} height="6" className="fill-navy" />
              </g>
            ))}

            {layout.rail && (
              <g>
                <rect x={start - 2} y={layout.rail} width={end - start + 9} height="4" className="fill-navy" />
                {Array.from({ length: 5 }, (_, i) => {
                  const cx = start + 18 + i * 26;
                  return (
                    <g key={i} strokeWidth="1.5" className="stroke-navy">
                      <path d={`M${cx} ${layout.rail + 4}v10`} fill="none" />
                      <path
                        d={`M${cx - 11} ${layout.rail + 22}l11-8 11 8v${i % 2 ? 92 : 68}h-22z`}
                        className={i % 3 === 1 ? "fill-brand" : "fill-white"}
                      />
                    </g>
                  );
                })}
              </g>
            )}
          </g>
        ))}
      </g>
    </svg>
  );
}

/* ---------- Hero ---------- */

const inputClass =
  "min-h-[36px] w-full rounded-none border-0 border-b-2 border-gray-300 bg-transparent px-0 text-base font-normal focus:border-navy focus:outline-none focus-visible:bg-gray-50";

export default function Hero() {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const handleChange = (e) => {
    let { name, value } = e.target;

    // Phone: digits only, max 10
    if (name === "phone") value = value.replace(/\D/g, "").slice(0, 10);

    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const validateAll = () => {
    const newErrors = {};
    REQUIRED.forEach((field) => {
      const msg = validateField(field, formData[field]);
      if (msg) newErrors[field] = msg;
    });
    setErrors(newErrors);

    const firstInvalid = Object.keys(newErrors)[0];
    if (firstInvalid) document.getElementById(`n-${firstInvalid}`)?.focus();
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateAll()) return;

    setLoading(true);
    setStatus("");

    const name = formData.name.trim();
    const phone = formData.phone;
    const sector = formData.sector.trim();
    const { date, type } = formData;

    try {
      const websiteUrl = window.location.hostname + window.location.pathname;

      const payload = {
        platform: websiteUrl,
        platformEmail: "aryaindustry36@gmail.com",
        supplierToken: "6a29506d0dd27bd1398dd5f8",
        name,
        phone,
        email: "N/A", // this form has no email field
        place: sector || "N/A",
        product: type,
        // The payload has no opening-date field, so it goes in the message
        message: `Noida quote enquiry\nPlanned opening: ${date || "N/A"}`,
      };

      const { data } = await axios.post("https://brandbnalo.com/api/form/add", payload);

      if (!data?.success) {
        setStatus("Your enquiry was not sent. Please try again.");
        return;
      }

      const whatsappText = `Hi, I am ${name}.

Shop type: ${type}
Sector / market: ${sector || "N/A"}
Planned opening: ${date || "N/A"}

I would like a quotation.

Contact: ${phone}`;

      const waUrl = `https://wa.me/918587901795?text=${encodeURIComponent(whatsappText)}`;

      setWhatsappUrl(waUrl);
      setSubmitted(true);
      setFormData(initialFormData);
      setErrors({});

      setTimeout(() => {
        window.open(waUrl, "_blank", "noopener,noreferrer");
      }, 1000);
    } catch (error) {
      console.error("Enquiry submission failed:", error);
      setStatus("We could not reach the server. Try again, or call +91 8587901795.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="noida-quote" className="border-b border-gray-200 bg-white">
      <div className="section-pad py-6 sm:py-8">
        {/* Intro: headline and copy share one baseline */}
     <header className="grid items-center gap-3 lg:grid-cols-[1.3fr_1fr] lg:gap-10">
  <h2 className="text-[clamp(32px,4.2vw,54px)] font-extrabold leading-[1.1] tracking-tight text-navy">
    Get Custom <span className="text-orange-400">Display Racks</span> for Your Store
  </h2>
  <div className="flex flex-col gap-2">
    <p className="text-[15px] leading-normal text-gray-700">
      Looking for a reliable display steel rack manufacturer in Noida? Arya Insulation manufactures steel display racks for supermarkets, grocery stores, garment shops, pharmacies and showrooms.
    </p>
  </div>
</header>


        {/* Configurator */}
        <div className="mt-5 border-2 border-navy">
          {submitted ? (
            <div role="status" className="mx-auto flex min-h-[360px] max-w-md flex-col items-center justify-center gap-4 p-6 text-center">
              <h3 className="text-3xl font-extrabold text-navy">Thank you!</h3>
              <p className="text-gray-600">Your enquiry has been received. Our team will get in touch with you shortly.</p>
              <a
                href={whatsappUrl}
                onClick={() => handleWhatsappClick({ source: "Website Navbar" })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center bg-green-700 px-6 font-semibold text-white"
              >
                Continue on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="min-h-[44px] px-4 text-sm font-semibold text-navy underline"
              >
                Submit another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid lg:grid-cols-[1.3fr_1fr]">
              {/* Shop type drives the drawing */}
              <div className="flex min-w-0 flex-col p-4 sm:p-5">
                <fieldset aria-describedby={errors.type ? "n-type-error" : undefined} className="min-w-0">
                  <legend className="float-left mb-3 w-full text-lg font-extrabold text-navy">
                    What kind of shop are you fitting out? <span className="text-red-600">*</span>
                  </legend>

                  <div className="clear-both grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {shopTypes.map((type, i) => (
                      <label key={type} className="cursor-pointer">
                        <input
                          id={i === 0 ? "n-type" : undefined}
                          type="radio"
                          name="type"
                          value={type}
                          checked={formData.type === type}
                          onChange={handleChange}
                          className="peer sr-only"
                        />
                        <span
                          className={`flex h-full min-h-[44px] items-center border px-3 py-1.5 text-[13.5px] font-semibold leading-snug text-navy hover:border-navy peer-checked:border-navy peer-checked:bg-navy peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-brand peer-focus-visible:ring-offset-2 ${
                            errors.type ? "border-red-500" : "border-gray-300"
                          }`}
                        >
                          {type}
                        </span>
                      </label>
                    ))}
                  </div>

                  {errors.type && (
                    <p id="n-type-error" role="alert" className="mt-2 text-sm font-medium text-red-600">
                      {errors.type}
                    </p>
                  )}

                </fieldset>

                <figure className="mt-3 flex flex-1 flex-col items-center justify-end gap-2">
                  <Rack type={formData.type} />
                  <figcaption className="text-center text-[13px] text-gray-600">
                    {formData.type
                      ? "Sample layout. Sizes and shelf counts are made to your space."
                      : "Choose a shop type to stock the rack."}
                  </figcaption>
                </figure>
              </div>

              {/* Contact details */}
              <div className="flex flex-col gap-2.5 border-t-2 border-navy bg-gray-50 p-4 sm:p-5 lg:border-l-2 lg:border-t-0">
                <div>
                  <h3 className="text-lg font-extrabold text-navy">Get a quotation</h3>
                  <p className="text-sm text-gray-600">Tell us your opening date and we&apos;ll plan backwards from it.</p>
                </div>

                {fields.map(([id, label, type, key]) => (
                  <label key={id} htmlFor={id} className="flex flex-col text-sm font-semibold text-navy">
                    <span>
                      {label}
                      {REQUIRED.includes(key) && <span className="text-red-600"> *</span>}
                    </span>
                    <input
                      id={id}
                      name={key}
                      type={type}
                      value={formData[key]}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      autoComplete={key === "name" ? "name" : key === "phone" ? "tel" : undefined}
                      inputMode={key === "phone" ? "numeric" : undefined}
                      maxLength={key === "phone" ? 10 : undefined}
                      min={key === "date" ? new Date().toISOString().split("T")[0] : undefined}
                      aria-invalid={!!errors[key]}
                      aria-describedby={errors[key] ? `${id}-error` : undefined}
                      className={`${inputClass} ${errors[key] ? "!border-red-500" : ""}`}
                    />
                    {errors[key] && (
                      <span id={`${id}-error`} role="alert" className="mt-1 text-sm font-medium text-red-600">
                        {errors[key]}
                      </span>
                    )}
                  </label>
                ))}

                {status && (
                  <p role="alert" className="text-[15px] font-semibold text-red-600">
                    {status}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-orange mt-auto w-full justify-center disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Sending..." : "Get my quote"}
                </button>
                <p className="text-center text-[13px] text-gray-600">
                  Call +91 8587901795 or{" "}
                  <a
                    href="https://wa.me/918587901795"
                    onClick={() => handleWhatsappClick({ source: "Website Navbar" })}
                    className="font-semibold text-navy underline"
                  >
                    chat with us on WhatsApp
                  </a>
                </p>
              </div>
            </form>
          )}
        </div>

        {/* Proof, set as one quiet shelf under the configurator */}
        <ul className="grid gap-x-8 gap-y-3 border-b-4 border-navy py-3 text-[13.5px] font-semibold text-navy sm:grid-cols-2 lg:flex lg:justify-between">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <p className="mt-2 text-[13px] text-gray-600">
          Manufacturing since 2011. Serving Noida, Greater Noida and Noida Extension.
        </p>
      </div>
    </section>
  );
}