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
  "Garment / saree showroom",
  "Footwear store",
  "Pharmacy / medical store",
  "Cosmetics / gift shop",
  "Grocery / supermarket",
  "Other retail shop",
];

// [id, label, type]  (id doubles as the state key)
const fields = [
  ["name", "Name", "text"],
  ["phone", "Mobile / WhatsApp number", "tel"],
  ["area", "Market / area in Delhi", "text"],
  ["size", "Shop size (sq ft)", "text"],
];

const initialFormData = {
  name: "",
  phone: "",
  area: "",
  size: "",
  shopType: "",
};

const REQUIRED = ["name", "phone", "shopType"];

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
    case "shopType":
      return v ? "" : "Please select your type of shop.";
    default:
      return "";
  }
};

const inputClass =
  "min-h-[48px] w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 font-normal text-navy transition focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/30";

export default function HeroLeadForm() {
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
    if (firstInvalid) document.getElementById(firstInvalid)?.focus();
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateAll()) return;

    setLoading(true);
    setStatus("");

    const name = formData.name.trim();
    const phone = formData.phone;
    const area = formData.area.trim();
    const size = formData.size.trim();
    const { shopType } = formData;

    try {
      const websiteUrl = window.location.hostname + window.location.pathname;

      const payload = {
        platform: websiteUrl,
        platformEmail: "aryaindustry36@gmail.com",
        supplierToken: "6a29506d0dd27bd1398dd5f8",
        name,
        phone,
        email: "N/A", // this form has no email field
        place: area || "N/A",
        product: shopType,
        // The payload has no shop-size field, so it goes in the message
        message: `Delhi layout enquiry\nShop size: ${size ? `${size} sq ft` : "N/A"}`,
      };

      const { data } = await axios.post(
        "https://brandbnalo.com/api/form/add",
        payload
      );

      if (!data?.success) {
        setStatus("❌ Failed to send. Please try again.");
        return;
      }

      const whatsappText = `Hi, I am ${name}.

Shop type: ${shopType}
Market / area: ${area || "N/A"}
Shop size: ${size ? `${size} sq ft` : "N/A"}

I would like a quotation.

Contact: ${phone}`;

      const waUrl = `https://wa.me/918587901795?text=${encodeURIComponent(
        whatsappText
      )}`;

      setWhatsappUrl(waUrl);
      setSubmitted(true);
      setFormData(initialFormData);
      setErrors({});

      setTimeout(() => {
        window.open(waUrl, "_blank", "noopener,noreferrer");
      }, 1000);
    } catch (error) {
      console.error("Enquiry submission failed:", error);
      setStatus("❌ Server error. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="delhi-quote" className="relative overflow-hidden bg-navy">
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl" />

      <div className="section-pad relative grid items-center gap-12 py-14 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:py-24">
        {/* Pitch */}
        <div className="flex flex-col items-start gap-6 text-white">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[13px] font-semibold">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-orange-500" />
            Serving all of Delhi
          </span>

          <h2 className="text-[clamp(32px,4.2vw,54px)] font-extrabold leading-[1.1] tracking-tight text-white">
            Get Custom <span className="text-orange-400">Display Racks</span> for Your Store
          </h2>

          <p className="text-[18px] leading-relaxed text-white/85">
            Arya Insulation manufactures display steel racks for supermarkets, grocery stores, garment shops, pharmacies and showrooms across Delhi.
          </p>
          <p className="text-[15px] leading-relaxed text-white/65">
            Choose from a wide range of retail display racks designed to organise products, utilise store space and improve product visibility.
          </p>

          <ul className="grid w-full gap-3 sm:grid-cols-2">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-[15px] font-medium">
                <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-500 text-sm font-bold">✓</span>
                {point}
              </li>
            ))}
          </ul>

          <p className="border-l-4 border-orange-500 pl-4 text-[15px] font-semibold">
            Manufacturing since 2011
          </p>
        </div>

        {submitted ? (
          <div className="flex min-h-[420px] flex-col items-center justify-center gap-3 rounded-3xl bg-white p-8 text-center shadow-2xl">
            <span aria-hidden="true" className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl text-green-600">✓</span>
            <h3 className="text-[24px] font-extrabold text-navy">Thank You!</h3>
            <p className="text-sm text-gray-600">
              Your enquiry has been received. Our team will contact you.
            </p>
            <a
              href={whatsappUrl}
              onClick={() => handleWhatsappClick({ source: "Website Navbar" })}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-green-600 px-6 font-semibold text-white transition-colors hover:bg-green-700"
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
          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid grid-cols-2 gap-4 rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="col-span-2 border-b border-gray-100 pb-4">
              <h3 className="text-[24px] font-extrabold text-navy">Get a Quotation</h3>
              <p className="mt-1 text-sm text-gray-600">Takes 30 seconds.</p>
            </div>

            {fields.map(([id, label, type]) => (
              <label
                key={id}
                htmlFor={id}
                className={`flex flex-col justify-between gap-1.5 text-sm font-semibold text-navy ${
                  id === "area" || id === "size" ? "col-span-2 sm:col-span-1" : "col-span-2"
                }`}
              >
                <span>
                  {label}
                  {REQUIRED.includes(id) && <span className="text-red-500"> *</span>}
                </span>
                <input
                  id={id}
                  name={id}
                  type={type}
                  value={formData[id]}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  autoComplete={id === "name" ? "name" : id === "phone" ? "tel" : undefined}
                  inputMode={id === "phone" ? "numeric" : id === "size" ? "numeric" : undefined}
                  maxLength={id === "phone" ? 10 : undefined}
                  aria-invalid={!!errors[id]}
                  aria-describedby={errors[id] ? `${id}-error` : undefined}
                  className={`${inputClass} ${errors[id] ? "!border-red-500" : ""}`}
                />
                {errors[id] && (
                  <span id={`${id}-error`} role="alert" className="text-sm font-medium text-red-600">
                    {errors[id]}
                  </span>
                )}
              </label>
            ))}

            <label htmlFor="shopType" className="col-span-2 flex flex-col gap-1.5 text-sm font-semibold text-navy">
              <span>
                Type of shop <span className="text-red-500">*</span>
              </span>
              <select
                id="shopType"
                name="shopType"
                value={formData.shopType}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={!!errors.shopType}
                aria-describedby={errors.shopType ? "shopType-error" : undefined}
                className={`${inputClass} ${errors.shopType ? "!border-red-500" : ""}`}
              >
                <option value="" disabled>Select type of shop</option>
                {shopTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              {errors.shopType && (
                <span id="shopType-error" role="alert" className="text-sm font-medium text-red-600">
                  {errors.shopType}
                </span>
              )}
            </label>

            {status && (
              <p role="alert" className="col-span-2 text-center text-[15px] font-semibold text-red-600">
                {status}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-orange col-span-2 min-h-[50px] justify-center disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Sending..." : "Get My Quote →"}
            </button>

            <div className="col-span-2 flex flex-col items-center gap-1 text-center">
              <span className="text-[13px] text-gray-600">Call or WhatsApp +91 8587901795</span>
              <a
                href="https://wa.me/918587901795"
                onClick={() => handleWhatsappClick({ source: "Website Navbar" })}
                className="text-sm font-semibold text-green-700 underline"
              >
                Prefer WhatsApp? Chat with us →
              </a>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}