import QuoteButton from "@/components/QuoteButton";
import { gurgaon } from "@/data/gurgaonContent";

const d = gurgaon.areas;

// Pin icon (outline for light chips, filled for dark chips)
const Pin = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    className={`h-4 w-4 shrink-0 ${className}`}
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

const StoreIcon = () => (
  <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" fill="none" aria-hidden="true">
    <path d="M8 22l4-12h40l4 12H8z" fill="#f97316" />
    <path d="M8 22c0 4 3 6 6.5 6S21 26 21 22c0 4 3 6 5.5 6S32 26 32 22c0 4 3 6 5.5 6S43 26 43 22c0 4 3 6 6.5 6S56 26 56 22" stroke="#fff" strokeWidth="2" />
    <rect x="12" y="28" width="40" height="24" rx="2" stroke="#0b3b8c" strokeWidth="3" />
    <rect x="34" y="34" width="12" height="9" rx="1" stroke="#0b3b8c" strokeWidth="3" />
    <rect x="17" y="34" width="12" height="18" stroke="#0b3b8c" strokeWidth="3" />
  </svg>
);

export default function AreaCloud() {
  // Split title so the last word can be highlighted in orange (e.g. "Gurgaon")
  const words = d.title.trim().split(" ");
  const highlight = words.pop();
  const rest = words.join(" ");

  return (
    <section className="section-pad relative overflow-hidden py-16 sm:py-20 text-center">
      <div className="absolute inset-0 -z-10 bg-cover bg-center" style={{ backgroundImage: "url('/area.png')" }} />

      <div className="relative mx-auto max-w-5xl">
        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-4">
          <span className="h-0.5 w-10 sm:w-16 bg-orange-500" />
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.5em] text-navy">
            Service Area
          </span>
          <span className="h-0.5 w-10 sm:w-16 bg-orange-500" />
        </div>

        {/* Title */}
        <h2 className="mt-4 text-[clamp(28px,4vw,52px)] font-extrabold leading-tight tracking-tight text-navy">
          {rest}{" "}
          <span className="relative inline-block italic text-orange-500">
            {highlight}
            <svg
              className="absolute -bottom-2 left-0 w-full"
              viewBox="0 0 200 12"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <path d="M2 8c40-8 120-8 196-2" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </span>
        </h2>

        {/* Lead */}
        <p className="mx-auto mt-6 max-w-[68ch] leading-relaxed text-gray-600">{d.lead}</p>

        {/* Areas card */}
        <div className="relative mt-14 rounded-[2.5rem] border border-orange-200/70 bg-white/80 px-4 pb-8 pt-12 shadow-[0_10px_40px_rgba(11,59,140,0.08)] backdrop-blur sm:px-10">
          {/* Orange ribbon heading */}
          <div className="absolute -top-6 left-1/2 w-max max-w-[92%] -translate-x-1/2">
            <div className="flex -skew-x-12 items-center gap-2 rounded-lg bg-gradient-to-r from-orange-500 to-orange-400 px-6 py-3 shadow-lg">
              <span className="flex skew-x-12 items-center gap-2 text-sm font-bold text-white sm:text-lg">
                <Pin className="h-5 w-5 text-white" />
                {d.sub}
              </span>
            </div>
          </div>

          {/* Chips */}
          <ul className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {d.items.map((a, i) => {
              const dark = i % 3 === 0;
              return (
                <li
                  key={a}
                  className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold shadow-md transition hover:-translate-y-0.5 hover:shadow-lg sm:text-base ${
                    dark
                      ? "bg-gradient-to-b from-[#0b3b8c] to-[#062a68] text-white"
                      : "border border-slate-200 bg-white text-navy"
                  }`}
                >
                  <Pin className={dark ? "text-white" : "text-navy"} />
                  {a}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Footer note with store icon */}
        <div className="mx-auto mt-10 flex max-w-3xl items-center justify-center gap-5 text-left">
          <StoreIcon />
          <span className="hidden h-12 w-px bg-navy/40 sm:block" />
          <p className="leading-relaxed text-gray-600">{d.note}</p>
        </div>
      <div className="mt-10 flex justify-center">
<QuoteButton />
</div>
</div>
    </section>
  );
}