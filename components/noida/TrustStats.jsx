import QuoteButton from "@/components/QuoteButton";
const stats = [
  [
    "2011",
    "Manufacturing since"
  ],
  [
    "10",
    "Rack categories"
  ],
  [
    "4",
    "Steps from enquiry to delivery"
  ],
  [
    "7–10",
    "Days typical delivery"
  ]
];

export default function TrustStats() {
  return (
    <section className="border-b border-gray-200 bg-white">
      <div className="section-pad grid gap-6 py-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(([value, label]) => (
          <div key={label} className="border-l-4 border-brand pl-4">
            <p className="text-[26px] font-extrabold text-navy">{value}</p>
            <p className="text-sm text-gray-600">{label}</p>
          </div>
        ))}
      </div>
    <div className="section-pad flex justify-center pb-6">
{/* <QuoteButton /> */}
</div>
</section>
  );
}