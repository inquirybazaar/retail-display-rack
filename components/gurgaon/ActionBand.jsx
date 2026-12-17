import QuoteButton from "@/components/QuoteButton";
import { gurgaon } from "@/data/gurgaonContent";

const d = gurgaon.cta;

const PHONE = "+918587901795";
const PHONE_DISPLAY = "+91 8587901795";
const WHATSAPP = "https://wa.me/918587901795";

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="currentColor" aria-hidden="true">
    <path d="M20.5 3.5A11 11 0 0 0 3.2 17.4L2 22l4.7-1.2A11 11 0 1 0 20.5 3.5zM12 20a8.9 8.9 0 0 1-4.5-1.2l-.3-.2-2.8.7.8-2.7-.2-.3A8.9 8.9 0 1 1 12 20zm4.9-6.6c-.3-.1-1.6-.8-1.8-.9-.3-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.6.1a7.3 7.3 0 0 1-3.6-3.1c-.3-.5.3-.5.8-1.5.1-.2 0-.3 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.900 11.900 0 0 0 4.600 4c1.700.7 2.400.8 3.200.7.500-.1 1.600-.7 1.800-1.300s.2-1.200.2-1.300-.2-.2-.5-.3z" />
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" className="mt-1 h-5 w-5 shrink-0 text-orange-400" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" className="fill-white/10 stroke-none" />
    <path d="M7.5 12.5l3 3 6-6.5" />
  </svg>
);

export default function ActionBand() {
  const [lead, ...rest] = d.paras;

  return (
    <section className="relative w-full overflow-hidden bg-[linear-gradient(115deg,#041b45_0%,#0b3b8c_38%,#1d4ed8_55%,#f97316_115%)] py-16 text-white sm:py-24">
      {/* Decorative layers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* Orange glow on the right */}
        <div className="absolute -right-32 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full bg-orange-500/50 blur-3xl" />
        {/* Blue glow on the left */}
        <div className="absolute -left-32 -top-24 h-96 w-96 rounded-full bg-sky-400/25 blur-3xl" />
        {/* Soft warm glow at the bottom */}
        <div className="absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-orange-400/20 blur-3xl" />
        {/* Dot pattern */}
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: "radial-gradient(#ffffff 1.2px, transparent 1.2px)",
            backgroundSize: "24px 24px",
          }}
        />
        {/* Diagonal accent stripe */}
        <div className="absolute -right-20 top-0 hidden h-full w-40 skew-x-[-18deg] bg-gradient-to-b from-orange-400/20 to-transparent lg:block" />
      </div>

      {/* Full-width wrapper with generous side padding on desktop */}
      <div className="relative mx-auto grid w-full max-w-[1600px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.7fr_1fr] lg:gap-16 lg:px-16 xl:px-24">
        {/* Left: content */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] backdrop-blur">
            <span className="h-2 w-2 animate-pulse rounded-full bg-orange-400" />
            Get a Free Quote
          </span>

          <h2 className="mt-5 text-[clamp(30px,3.6vw,56px)] font-extrabold leading-[1.08] tracking-tight">
            {d.title}
          </h2>

          <div className="mt-5 h-1.5 w-24 rounded-full bg-gradient-to-r from-orange-400 to-orange-600" />

          {lead && (
            <p className="mt-6 max-w-[70ch] text-lg font-medium leading-relaxed text-white/90 lg:text-xl">
              {lead}
            </p>
          )}

          {rest.length > 0 && (
            <ul className="mt-6 space-y-3">
              {rest.map((p) => (
                <li key={p} className="flex max-w-[70ch] items-start gap-3 font-medium leading-relaxed text-white/80">
                  <CheckIcon />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Right: action card */}
        <div className="rounded-3xl border border-white/25 bg-white/10 p-5 shadow-[0_25px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-8">
          <p className="mb-5 text-center text-sm font-bold uppercase tracking-widest text-white/80">
            Talk to our team
          </p>

          <div className="flex flex-col gap-3 text-center font-bold">
            <QuoteButton className="group flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-orange-400 px-6 py-4 text-white shadow-lg shadow-orange-900/30 transition hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-300/50">
              {d.button}
              <ArrowIcon />
            </QuoteButton>

            <div className="my-1 flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-white/60">
              <span className="h-px flex-1 bg-white/25" />
              or
              <span className="h-px flex-1 bg-white/25" />
            </div>

            <a
              href={`tel:${PHONE}`}
              className="flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-[#0b3b8c] shadow-md transition hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-white/40"
            >
              <PhoneIcon />
              Call {PHONE_DISPLAY}
            </a>

            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40"
            >
              <WhatsAppIcon />
              WhatsApp Us
            </a>
          </div>

          <p className="mt-5 text-center text-xs font-medium text-white/70">
            Quick response • No obligation
          </p>
        </div>
      </div>
    </section>
  );
}