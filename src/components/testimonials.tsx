export default function Testimonials() {

  const reviews = [

    {
      name: "Aman Sharma",
      text: "Best dairy ecommerce platform I have used.",
    },

    {
      name: "Priya Verma",
      text: "Fresh products and super fast delivery.",
    },

    {
      name: "Rohit Patel",
      text: "UI feels premium and products are amazing.",
    },

  ];

  return (

    <section className="mx-auto max-w-7xl px-6 py-24">

      <div className="mb-16 text-center">

        <p className="text-green-400">
          Testimonials
        </p>

        <h2 className="mt-4 text-5xl font-bold tracking-tight">

          What Customers Say

        </h2>

      </div>

      <div className="grid gap-8 lg:grid-cols-3">

        {reviews.map((review) => (

          <div
            key={review.name}
            className="rounded-3xl border border-white/10 bg-zinc-900 p-8"
          >

            <p className="leading-relaxed text-zinc-300">

              "{review.text}"

            </p>

            <div className="mt-8">

              <h3 className="text-xl font-semibold">

                {review.name}

              </h3>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}