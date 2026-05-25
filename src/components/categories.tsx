import Link from "next/link";

const categories = [
  {
    title: "Fresh Milk",
    href: "/products?category=Milk",
    text: "Cow, buffalo, and daily milk packs from listed sellers.",
  },
  {
    title: "Paneer",
    href: "/products?category=Paneer",
    text: "Soft paneer blocks for home cooking, snacks, and restaurants.",
  },
  {
    title: "Curd",
    href: "/products?category=Curd",
    text: "Fresh curd and dahi for daily meals and family subscriptions.",
  },
  {
    title: "Desi Ghee",
    href: "/products?category=Ghee",
    text: "Aromatic ghee options from dairy vendors and farm brands.",
  },
  {
    title: "Butter",
    href: "/products?category=Butter",
    text: "Fresh butter packs with clear units, stock, and pricing.",
  },
  {
    title: "Farm Products",
    href: "/vendors",
    text: "Discover sellers, service areas, and their complete product lists.",
  },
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
          <Link
            key={category.title}
            href={category.href}
            className="rounded-lg border border-white/10 bg-zinc-900 p-8 transition hover:-translate-y-2 hover:border-green-500/30"
          >

            <h3 className="text-2xl font-semibold tracking-tight">
              {category.title}
            </h3>

            <p className="mt-3 text-zinc-400">
              {category.text}
            </p>

          </Link>
        ))}

      </div>

    </section>
  );
}
