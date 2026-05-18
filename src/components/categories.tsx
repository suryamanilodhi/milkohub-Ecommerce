const categories = [
  "Fresh Milk",
  "Paneer",
  "Curd",
  "Desi Ghee",
  "Butter",
  "Farm Products",
];

export default function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">

      <div className="mb-14 text-center">

        <p className="text-green-400">
          Categories
        </p>

        <h2 className="mt-2 text-5xl font-bold tracking-tight">
          Explore Dairy Categories
        </h2>

      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

        {categories.map((category) => (
          <div
            key={category}
            className="rounded-3xl border border-white/10 bg-zinc-900 p-10 transition hover:-translate-y-2 hover:border-green-500/30"
          >

            <h3 className="text-2xl font-semibold tracking-tight">
              {category}
            </h3>

            <p className="mt-3 text-zinc-400">
              Premium organic dairy products with fast delivery.
            </p>

          </div>
        ))}

      </div>

    </section>
  );
}