import { ArrowRight, MapPin, Quote, Star } from "lucide-react";

const featured = {
  quote: "Thank you Arya Display Rack, good behaviour and best material.",
  name: "Vineet Mishra",
  product: "Supermarket Display Rack",
  place: "New Delhi",
};

const ratings = [
  { name: "Sanjib Debbarma", product: "Supermarket Display Rack", place: "Sonamura, Tripura" },
  { name: "Sudip Chowdhury", product: "Grocery Store Rack", place: "Bardhaman, West Bengal" },
  { name: "Santosh", product: "Wall Display Racks", place: "Talegaon Dabhade, Maharashtra" },
];

// Gold stars clipped to the score, over a grey row
function Stars({ value, className = "h-5 w-5" }) {
  const row = (color) =>
    [1, 2, 3, 4, 5].map((n) => (
      <Star key={n} aria-hidden="true" className={`shrink-0 fill-current ${color} ${className}`} />
    ));

  return (
    <span role="img" aria-label={`${value} out of 5 stars`} className="relative inline-flex">
      <span className="flex">{row("text-gray-300")}</span>
      <span className="absolute inset-y-0 left-0 flex overflow-hidden" style={{ width: `${(value / 5) * 100}%` }}>
        {row("text-amber-400")}
      </span>
    </span>
  );
}

function Avatar({ name }) {
  const initials = name.split(" ").map((w) => w[0]).join("");
  return (
    <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-100 text-sm font-extrabold text-orange-600">
      {initials}
    </span>
  );
}

export default function CityPageReviews() {
  return (
    <section id="delhi-reviews" className="border-b border-gray-200 bg-slate-50">
      <div className="section-pad py-14 lg:py-24">
        {/* Header and overall score */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-orange-600">Customer reviews</span>
            <h2 className="mt-3 text-[clamp(28px,3.4vw,44px)] font-extrabold leading-tight text-navy">
              What Our Customers Say
            </h2>
          </div>

          <div className="flex items-center gap-4 self-start rounded-2xl bg-white px-6 py-4 shadow-md lg:self-auto">
            <p className="text-5xl font-extrabold leading-none text-navy">4.5</p>
            <div>
              <Stars value={4.5} />
              <p className="mt-1 text-sm text-gray-600">From 72 users</p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {/* Featured review */}
          <figure className="relative flex flex-col justify-between gap-10 overflow-hidden rounded-3xl bg-navy p-8 sm:p-10">
            <Quote aria-hidden="true" className="h-12 w-12 text-orange-400" />
            <blockquote className="text-[24px] font-semibold leading-snug text-white sm:text-[30px]">
              {featured.quote}
            </blockquote>
            <figcaption className="flex items-center gap-4">
              <Avatar name={featured.name} />
              <div>
                <p className="font-bold text-white">{featured.name}</p>
                <p className="text-sm text-white/70">{featured.product} · {featured.place}</p>
              </div>
            </figcaption>
          </figure>

          {/* Star ratings */}
          <ul className="grid gap-4">
            {ratings.map((r) => (
              <li key={r.name} className="flex flex-col justify-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lg sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <Avatar name={r.name} />
                  <div>
                    <p className="font-bold text-navy">{r.name}</p>
                    <p className="flex items-center gap-1 text-sm text-gray-600">
                      <MapPin aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                      {r.place}
                    </p>
                  </div>
                </div>
                <div className="sm:text-right">
                  <Stars value={5} className="h-4 w-4" />
                  <p className="mt-1 text-sm font-medium text-navy">{r.product}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 text-center">
          <a
            href="https://www.aryadisplayrack.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-navy px-7 py-3 font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
          >
            Visit our company website <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}