export default function Testimonials() {

  const reviews = [

    {
      name: "Aman Sharma",
      role: "Morning milk customer",
      text: "The product pages are clear, checkout is simple, and the delivery updates make ordering dairy feel dependable.",
    },

    {
      name: "Priya Verma",
      role: "Home baker",
      text: "I can compare paneer, curd, and ghee from different sellers without calling every local shop.",
    },

    {
      name: "Rohit Patel",
      role: "Dairy vendor",
      text: "The vendor dashboard gives me a practical place to upload products, track orders, and grow beyond walk-in customers.",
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
            className="rounded-lg border border-white/10 bg-zinc-900 p-8"
          >

            <p className="leading-relaxed text-zinc-300">

              &ldquo;{review.text}&rdquo;

            </p>

            <div className="mt-8">

              <h3 className="text-xl font-semibold">

                {review.name}

              </h3>
              <p className="mt-1 text-sm text-zinc-500">{review.role}</p>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}
