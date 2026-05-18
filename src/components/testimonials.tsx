const testimonials = [
  {
    name: "Rohit Sharma",
    review:
      "MilkoHub delivers the freshest dairy products. The quality is amazing.",
  },

  {
    name: "Priya Verma",
    review:
      "Best dairy ecommerce platform I have used. Super fast delivery.",
  },

  {
    name: "Aman Patel",
    review:
      "Organic products and premium service. Highly recommended.",
  },
];

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">

      <div className="mb-14 text-center">

        <p className="text-green-400">
          Testimonials
        </p>

        <h2 className="mt-2 text-5xl font-bold tracking-tight">
          What Customers Say
        </h2>

      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

        {testimonials.map((item) => (
          <div
            key={item.name}
            className="rounded-3xl border border-white/10 bg-zinc-900 p-8"
          >

            <p className="leading-relaxed text-zinc-400">
              "{item.review}"
            </p>

            <h3 className="mt-6 text-xl font-semibold">
              {item.name}
            </h3>

          </div>
        ))}

      </div>

    </section>
  );
}