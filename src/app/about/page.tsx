import Link from "next/link";
import {
  BadgeCheck,
  ClipboardCheck,
  Leaf,
  PackageCheck,
  ShieldCheck,
  Truck,
} from "lucide-react";

const promises = [
  {
    icon: ClipboardCheck,
    title: "Verified seller onboarding",
    text: "Dairy farms and local suppliers are reviewed before their products are listed for customers.",
  },
  {
    icon: PackageCheck,
    title: "Freshness-first catalogue",
    text: "Milk, paneer, curd, ghee, butter, and daily essentials are organized for fast local discovery.",
  },
  {
    icon: Truck,
    title: "Built for daily delivery",
    text: "The marketplace flow supports morning dispatch, city-wise fulfilment, and clear order tracking.",
  },
  {
    icon: ShieldCheck,
    title: "Secure checkout",
    text: "Customers can place orders with secure online payments or cash on delivery where available.",
  },
];

const values = [
  "Clean sourcing from accountable dairy sellers",
  "Transparent pricing, stock, and product information",
  "Respectful support for customers, vendors, and admins",
  "Local commerce that helps quality producers sell directly",
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1fr_420px] lg:items-center">
        <div>
          <p className="text-green-400">About Lactora</p>
          <h1 className="mt-3 max-w-4xl text-5xl font-bold tracking-tight md:text-7xl">
            Lactora makes dairy commerce simple for everyone
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400">
            Lactora is a smart dairy commerce platform for families, farms,
            local milk suppliers, and dairy brands. Customers can discover
            fresh products, sellers can manage listings and orders, and admins
            can keep marketplace operations organized from one clean system.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/products"
              className="rounded-full bg-green-500 px-7 py-4 font-semibold text-black transition hover:bg-green-400"
            >
              Explore Products
            </Link>
            <Link
              href="/sell"
              className="rounded-full border border-white/10 px-7 py-4 font-semibold transition hover:bg-white/10"
            >
              Sell On Lactora
            </Link>
          </div>
        </div>

        <aside className="rounded-lg border border-white/10 bg-zinc-900 p-8">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-lg bg-green-500/10 text-green-400">
            <Leaf size={30} />
          </div>
          <h2 className="mt-6 text-3xl font-bold tracking-tight">
            Our mission
          </h2>
          <p className="mt-4 leading-relaxed text-zinc-400">
            Help customers understand where their dairy comes from, help
            sellers reach more local buyers, and keep every order easier to
            manage from listing to delivery.
          </p>
        </aside>
      </section>

      <section className="border-y border-white/10 bg-zinc-950">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map((item) => (
            <article
              key={item.title}
              className="rounded-lg border border-white/10 bg-black p-6"
            >
              <item.icon className="text-green-400" size={28} />
              <h2 className="mt-5 text-xl font-semibold">{item.title}</h2>
              <p className="mt-3 leading-relaxed text-zinc-400">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[420px_1fr]">
        <div>
          <p className="text-green-400">How We Work</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight">
            Marketplace operations with real accountability
          </h2>
        </div>

        <div className="grid gap-4">
          {values.map((value) => (
            <div
              key={value}
              className="flex items-start gap-4 rounded-lg border border-white/10 bg-zinc-900 p-5"
            >
              <BadgeCheck className="mt-1 shrink-0 text-green-400" size={22} />
              <p className="text-zinc-300">{value}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
