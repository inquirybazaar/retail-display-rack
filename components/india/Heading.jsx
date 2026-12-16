// Section title with the rack "shelf beam" underneath, used only on the India page.
export default function Heading({ title, paragraphs = [], center = false }) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <h2 className="text-balance text-[clamp(28px,3.2vw,44px)] font-extrabold leading-[1.14] tracking-tight">{title}</h2>
      <span aria-hidden="true" className={`mt-4 flex w-24 items-center ${center ? "mx-auto" : ""}`}>
        <span className="h-4 w-1.5 rounded-sm bg-navy" />
        <span className="h-1.5 flex-1 bg-brand" />
        <span className="h-4 w-1.5 rounded-sm bg-navy" />
      </span>
      {paragraphs.map((p) => (
        <p key={p} className="mt-4 text-[16px] leading-relaxed text-navy/80">{p}</p>
      ))}
    </div>
  );
}
