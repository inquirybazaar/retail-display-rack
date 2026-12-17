"use client";

import { useState } from "react";
import axios from "axios";
import { handleWhatsappClick } from "@/lib/track";

const points = [
  "Customised Rack Sizes",
  "In-house Manufacturing",
  "Quality-Tested Products",
  "Pan-India Supply",
];

const shopTypes = [
  "Garment / Boutique",
  "Cosmetics & Gift Shop",
  "Footwear Store",
  "Pharmacy / Medical Store",
  "Grocery / Kirana Store",
  "Other Retail Shop",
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

/* ---------- Styling helpers ---------- */

const ORANGE = "#ff7a00";

const fieldBase =
  "h-12 w-full rounded-xl border bg-white px-4 text-[15px] text-navy placeholder:text-gray-400 focus:outline-none focus:ring-2";
const fieldState = (hasError) =>
  hasError
    ? "border-red-500 focus:ring-red-200"
    : "border-gray-200 hover:border-gray-300 focus:border-navy focus:ring-navy/20";
const labelClass = "flex items-baseline justify-between text-sm font-bold text-navy";
const actionBtn =
  "flex min-h-[54px] items-center justify-center rounded-xl px-3 text-[15px] font-bold text-white shadow-md transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy";

const defaultIntro =
  "Looking for a reliable display steel rack manufacturer? We offer custom rack designs, sizes and configurations to match your store requirements.";

// City pages reuse this hero; the defaults keep the Noida page working as before
export default function Hero({
  city = "Noida",
  intro = defaultIntro,
  anchorId = "noida-quote",
  areaPlaceholder = "e.g. Indirapuram",
}) {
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

  // Props shared by every text input in the details column
  const inputProps = (key) => ({
    id: `n-${key}`,
    name: key,
    value: formData[key],
    onChange: handleChange,
    onBlur: handleBlur,
    "aria-invalid": !!errors[key],
    "aria-describedby": errors[key] ? `n-${key}-error` : undefined,
  });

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
        message: `${city} quote enquiry\nPlanned opening: ${date || "N/A"}`,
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
    <section
      id={anchorId}
      className="relative overflow-hidden bg-gradient-to-br from-white via-slate-50 to-blue-50/60"
    >
      <div className="section-pad py-8 sm:py-10">
        {submitted ? (
          <div
            role="status"
            className="mx-auto flex min-h-[360px] max-w-md flex-col items-center justify-center gap-4 rounded-[28px] bg-white p-8 text-center shadow-[0_10px_40px_rgba(15,40,100,0.12)]"
          >
            <h3 className="text-3xl font-extrabold text-navy">Thank you!</h3>
            <p className="text-gray-600">
              Your enquiry has been received. Our team will get in touch with you shortly.
            </p>
            <a
              href={whatsappUrl}
              onClick={() => handleWhatsappClick({ source: "Website Navbar" })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-green-700 px-6 font-semibold text-white"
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
            className="grid items-start gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10"
          >
            {/* ---------- Left: headline + shop type ---------- */}
            <div className="min-w-0">
              <div className="flex items-center gap-3">
                <span className="h-0.5 w-10 bg-[#ff7a00] sm:w-14" />
                <span className="text-sm font-bold tracking-[0.35em] text-navy">CUSTOM SOLUTIONS</span>
                <span className="hidden h-0.5 w-14 bg-[#ff7a00] sm:block" />
              </div>

              <h2 className="mt-4 text-[clamp(34px,4.4vw,58px)] font-extrabold leading-[1.08] tracking-tight text-navy">
                Get Custom <span style={{ color: ORANGE }}>Display Racks</span> for Your Store
              </h2>

              <p className="mt-4 max-w-[640px] text-[17px] leading-relaxed text-slate-600">{intro}</p>

              {/* Shop type */}
              <fieldset
                aria-describedby={errors.type ? "n-type-error" : undefined}
                className="mt-8 min-w-0"
              >
                <legend
                  className="relative z-10 -mb-px inline-block bg-gradient-to-r from-[#ff7a00] to-[#ff6a00] py-3 pl-6 pr-14 text-base font-extrabold text-white sm:text-lg"
                  style={{ clipPath: "polygon(6% 0, 100% 0, 92% 100%, 0 100%)", marginLeft: "1.25rem" }}
                >
                  What kind of shop are you fitting out? <span aria-hidden="true">*</span>
                </legend>

                <div
                  className={`-mt-2 rounded-3xl bg-white p-4 shadow-[0_10px_40px_rgba(15,40,100,0.10)] sm:p-5 ${
                    errors.type ? "ring-2 ring-red-400" : ""
                  }`}
                >
                  <div className="grid grid-cols-2 gap-3 pt-3 sm:grid-cols-3 sm:gap-4">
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
                        <span className="flex h-full min-h-[76px] items-center rounded-2xl border-2 border-slate-200 bg-white px-4 py-3 text-[17px] font-extrabold leading-snug text-navy transition-colors hover:border-[#ff7a00]/60 peer-checked:border-[#ff7a00] peer-checked:bg-orange-50 peer-focus-visible:ring-2 peer-focus-visible:ring-navy peer-focus-visible:ring-offset-2 sm:min-h-[96px] sm:px-5">
                          {type}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {errors.type && (
                  <p id="n-type-error" role="alert" className="mt-2 text-sm font-medium text-red-600">
                    {errors.type}
                  </p>
                )}
              </fieldset>
            </div>

            {/* ---------- Right: quotation card ---------- */}
            <div className="overflow-hidden rounded-[32px] bg-white shadow-[0_16px_50px_rgba(15,40,100,0.18)]">
              {/* Header */}
              <div className="relative overflow-hidden bg-gradient-to-r from-[#0a2a66] to-[#0f3a85] px-6 pb-12 pt-5 sm:px-10">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute right-0 top-0 h-full w-40 sm:w-56"
                >
                  <path d="M38 0H100V100Q92 38 38 0Z" fill={ORANGE} />
                </svg>
                <h3 className="relative text-3xl font-extrabold text-white sm:text-[40px] sm:leading-tight">
                  Get a Quotation
                </h3>
                <p className="relative mt-1 max-w-[520px] text-sm text-white/90 sm:text-[15px]">
                  Share your details and our team will call you with sizes, shelf counts and pricing.
                </p>
              </div>

              {/* Body */}
              <div className="relative -mt-7 flex flex-col gap-4 rounded-t-[32px] bg-white p-6 sm:px-8">
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="n-name" className={labelClass}>
                    <span>
                      Your Name <span className="text-red-600">*</span>
                    </span>
                  </label>
                  <input
                    {...inputProps("name")}
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Rahul Sharma"
                    className={`${fieldBase} ${fieldState(errors.name)}`}
                  />
                  {errors.name && (
                    <p id="n-name-error" role="alert" className="text-sm font-medium text-red-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="n-phone" className={labelClass}>
                    <span>
                      Mobile / WhatsApp Number <span className="text-red-600">*</span>
                    </span>
                  </label>
                  <div
                    className={`flex overflow-hidden rounded-xl border bg-white focus-within:ring-2 ${
                      errors.phone
                        ? "border-red-500 focus-within:ring-red-200"
                        : "border-gray-200 hover:border-gray-300 focus-within:border-navy focus-within:ring-navy/20"
                    }`}
                  >
                    <span className="flex items-center gap-1.5 border-r border-gray-200 bg-gray-50 px-4 text-[15px] font-bold text-navy">
                      +91
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                    <input
                      {...inputProps("phone")}
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      maxLength={10}
                      placeholder="98765 43210"
                      className="h-12 min-w-0 flex-1 bg-transparent px-4 text-[15px] text-navy placeholder:text-gray-400 focus:outline-none"
                    />
                  </div>
                  {errors.phone ? (
                    <p id="n-phone-error" role="alert" className="text-sm font-medium text-red-600">
                      {errors.phone}
                    </p>
                  ) : (
                    <p className="text-xs text-gray-500">10-digit Indian mobile number</p>
                  )}
                </div>

                {/* Sector + opening date */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="n-sector" className={labelClass}>
                      <span>Sector / Market</span>
                      <span className="text-xs font-normal text-gray-500">Optional</span>
                    </label>
                    <input
                      {...inputProps("sector")}
                      type="text"
                      placeholder={areaPlaceholder}
                      className={`${fieldBase} ${fieldState(false)}`}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="n-date" className={labelClass}>
                      <span>Planned Opening</span>
                      <span className="text-xs font-normal text-gray-500">Optional</span>
                    </label>
                    <input
                      {...inputProps("date")}
                      type="date"
                      min={new Date().toISOString().split("T")[0]}
                      className={`${fieldBase} ${fieldState(false)}`}
                    />
                  </div>
                </div>

                {status && (
                  <p role="alert" className="rounded-lg border-l-4 border-red-600 bg-red-50 p-3 text-sm font-semibold text-red-700">
                    {status}
                  </p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="mt-1 flex min-h-[58px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#ff8a1f] to-[#ff6a00] text-lg font-extrabold text-white shadow-[0_8px_20px_rgba(255,122,0,0.35)] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    "Sending..."
                  ) : (
                    <>
                      Get My Quote
                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </>
                  )}
                </button>

                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <span className="h-px flex-1 bg-gray-200" />
                  Or contact us directly
                  <span className="h-px flex-1 bg-gray-200" />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5">
                  <a
                    href="tel:+918587901795"
                    className={`${actionBtn} bg-gradient-to-b from-[#12408f] to-[#0a2a66]`}
                  >
                    Call: +91 8587901795
                  </a>
                  <a
                    href="https://wa.me/918587901795"
                    onClick={() => handleWhatsappClick({ source: "Website Navbar" })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${actionBtn} bg-gradient-to-b from-[#22c55e] to-[#15a34a]`}
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </form>
        )}

        {/* ---------- Proof bar ---------- */}
        <ul className="mt-8 grid grid-cols-2 gap-y-4 rounded-3xl bg-white px-4 py-6 shadow-[0_10px_40px_rgba(15,40,100,0.10)] lg:grid-cols-4 lg:gap-y-0">
          {points.map((point, i) => (
            <li
              key={point}
              className={`px-3 text-center text-[15px] font-bold text-navy lg:text-base ${
                i > 0 ? "lg:border-l-2 lg:border-[#ff7a00]" : ""
              }`}
            >
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}