import QuoteButton from "@/components/QuoteButton";
import { wrap, h2, lead } from "./sectionStyles";
import { Check } from "lucide-react";

const split = (s) => s.split("|");
export default function StackedSteps() {
  const steps = [
    ["Share Your Requirements", "Tell us about your store type, rack requirements, dimensions, number of shelves, material and preferred finish. You can share your requirements by call, WhatsApp or email.", "Free consultation with our team|Rack recommendations for your store category|Discussion of size, design and budget|Quick response to your enquiry"],
    ["Get a Custom Design", "We plan the rack configuration according to your store space and product display requirements. You can review the proposed specifications before approving the order.", "Custom sizes and shelf counts|Material and finish recommendations|Itemised quotation|Design changes before approval"],
    ["Manufacturing & Quality Check", "After approval, the racks are manufactured in our own unit using our punching, bending, welding and powder-coating facilities.", "In-house punching, bending and welding|Tank phosphating and powder coating|Strength and rust-resistance checks|Finishing and quality inspection before dispatch"],
    ["Delivery by Road", "After production and quality checks, we arrange dispatch by road. Our typical listed delivery time is around 7–10 days, subject to product specifications, order quantity and delivery location.", "Road dispatch|Delivery coordination|Easy assembly on site|Support for reorders and additional requirements"],
  ];
  return (
    <section className={`${wrap} bg-steel-100`}>
      <h2 className={h2}>From Enquiry to Delivery in 4 Simple Steps</h2>
      <p className={lead}>We follow a straightforward process to understand your requirements, manufacture the racks and arrange dispatch.</p>
      <ol className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {steps.map(([t, d, list], i) => (
          <li key={t} className="flex flex-col rounded-2xl border border-gray-200 bg-white shadow-sm border-t-4 border-t-brand p-6">
            <span aria-hidden className="grid h-11 w-11 place-items-center rounded-full bg-navy font-extrabold text-white">{i + 1}</span>
            <h3 className="mt-5 text-lg font-extrabold leading-snug text-navy">Step {i + 1}: {t}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">{d}</p>
            <ul className="mt-5 space-y-2 border-t border-gray-200 pt-5 text-sm text-navy">
              {split(list).map((x) => (
                <li key={x} className="flex gap-2"><Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{x}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    <div className="mt-10 flex justify-center">
<QuoteButton />
</div>
</section>
  );
}
