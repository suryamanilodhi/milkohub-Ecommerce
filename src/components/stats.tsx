const stats = [
  {
    number: "10K+",
    label: "Happy Customers",
  },

  {
    number: "500+",
    label: "Trusted Dairy Farms",
  },

  {
    number: "24/7",
    label: "Fast Delivery",
  },

  {
    number: "100%",
    label: "Organic Products",
  },
];

export default function Stats() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-3xl border border-white/10 bg-zinc-900 p-10 text-center"
          >

            <h2 className="text-5xl font-bold tracking-tight text-green-400">
              {stat.number}
            </h2>

            <p className="mt-4 text-zinc-400">
              {stat.label}
            </p>

          </div>
        ))}

      </div>

    </section>
  );
}