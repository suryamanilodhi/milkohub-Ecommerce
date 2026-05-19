export default function Features() {

  const features = [

    {
      title: "Farm Fresh",
      desc: "Delivered directly from trusted dairy farms.",
      icon: "🥛",
    },

    {
      title: "Fast Delivery",
      desc: "Get products delivered within 24 hours.",
      icon: "🚚",
    },

    {
      title: "100% Organic",
      desc: "Pure organic products with no chemicals.",
      icon: "🌿",
    },

    {
      title: "Secure Payments",
      desc: "Safe checkout with Razorpay integration.",
      icon: "💳",
    },

  ];

  return (

    <section className="mx-auto max-w-7xl px-6 py-24">

      <div className="mb-16 text-center">

        <p className="text-green-400">
          Why Choose Us
        </p>

        <h2 className="mt-4 text-5xl font-bold tracking-tight">

          Premium Dairy Experience

        </h2>

      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

        {features.map((feature) => (

          <div
            key={feature.title}
            className="rounded-3xl border border-white/10 bg-zinc-900 p-8 transition hover:-translate-y-2 hover:border-green-500/30"
          >

            <div className="text-5xl">
              {feature.icon}
            </div>

            <h3 className="mt-6 text-2xl font-bold">

              {feature.title}

            </h3>

            <p className="mt-4 leading-relaxed text-zinc-400">

              {feature.desc}

            </p>

          </div>

        ))}

      </div>

    </section>
  );
}