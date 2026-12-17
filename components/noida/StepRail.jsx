import QuoteButton from "@/components/QuoteButton";
const steps = [
  [
    "Share Your Requirements",
    "Tell us about your store type, rack requirements, dimensions, number of shelves, material and preferred finish. You can share your requirements by call, WhatsApp or email.",
    [
      "Free consultation with our team",
      "Rack recommendations for your store category",
      "Discussion of size, design and budget",
      "Quick response to your enquiry"
    ]
  ],
  [
    "Get a Custom Design",
    "We plan the rack configuration according to your store space and product display requirements. You can review the proposed specifications before approving the order.",
    [
      "Custom sizes and shelf counts",
      "Material and finish recommendations",
      "Itemised quotation",
      "Design changes before approval"
    ]
  ],
  [
    "Manufacturing & Quality Check",
    "After approval, the racks are manufactured in our own unit using our punching, bending, welding and powder-coating facilities.",
    [
      "In-house punching, bending and welding",
      "Tank phosphating and powder coating",
      "Strength and rust-resistance checks",
      "Finishing and quality inspection before dispatch"
    ]
  ],
  [
    "Delivery by Road",
    "After production and quality checks, we arrange dispatch by road to Noida. Our typical listed delivery time is around 7–10 days, subject to product specifications, order quantity and delivery arrangements.",
    [
      "Road dispatch",
      "Delivery coordination",
      "Easy assembly on site",
      "Support for reorders and additional requirements"
    ]
  ]
];

export default function StepRail() {
  return (
    <section className="section-pad py-16 sm:py-20 bg-steel-100">
      <h2 className="text-[clamp(28px,3vw,40px)] font-extrabold leading-tight tracking-tight text-navy">From Enquiry to Delivery in 4 Simple Steps</h2>
      <p className="mt-4 max-w-[68ch] leading-relaxed text-gray-600">We follow a straightforward process to understand your requirements, manufacture the racks and arrange dispatch to Noida.</p>
      <ol className="mt-10">
        {steps.map(([t, x, list], i) => (
          <li key={t} className="relative pb-8 pl-16 last:pb-0">
            {i < steps.length - 1 && <span aria-hidden className="absolute bottom-0 left-[21px] top-11 w-0.5 bg-navy/20" />}
            <span aria-hidden className="absolute left-0 top-0 grid h-11 w-11 place-items-center rounded-full bg-brand font-extrabold text-navy">{i + 1}</span>
            <div className="grid gap-6 rounded-xl bg-white p-6 shadow-sm lg:grid-cols-2">
              <div><h3 className="text-lg font-extrabold text-navy">Step {i + 1}: {t}</h3><p className="mt-2 text-gray-600">{x}</p></div>
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-navy marker:text-brand">{list.map((l) => <li key={l}>{l}</li>)}</ul>
            </div>
          </li>
        ))}
      </ol>
    <div className="mt-10 flex justify-center">
<QuoteButton />
</div>
</section>
  );
}
