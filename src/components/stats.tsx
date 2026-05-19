export default function Stats() {

  const stats = [

    {
      value: "10K+",
      label: "Happy Customers",
    },

    {
      value: "500+",
      label: "Daily Deliveries",
    },

    {
      value: "50+",
      label: "Farm Partners",
    },

    {
      value: "24/7",
      label: "Customer Support",
    },

  ];

  return (

    <section className="border-y border-white/10 bg-zinc-950 py-24">

      <div className="mx-auto grid max-w-7xl gap-10 px-6 text-center md:grid-cols-2 lg:grid-cols-4">

        {stats.map((stat) => (

          <div key={stat.label}>

            <h2 className="text-5xl font-bold text-green-400">

              {stat.value}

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