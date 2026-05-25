import Link from "next/link";
import { CheckCircle2, ClipboardList, Package, TrendingUp } from "lucide-react";

const steps = [
  "Create a vendor account with farm details",
  "Add dairy products with price, stock, and delivery unit",
  "Receive customer orders from the marketplace",
  "Pack, dispatch, and track vendor revenue",
];

const benefits = [
  {
    icon: Package,
    title: "Product catalogue",
    text: "Upload images, category, price, unit, stock, and descriptions from the seller dashboard.",
  },
  {
    icon: ClipboardList,
    title: "Order visibility",
    text: "See incoming order items, customer city, payment status, and revenue signals.",
  },
  {
    icon: TrendingUp,
    title: "Local growth",
    text: "Reach customers who are already searching for fresh dairy in your service area.",
  },
];

export default function SellPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-20 text-white">
      <section className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_420px]">
        <div>
          <p className="text-green-400">Sell On Lactora</p>
          <h1 className="mt-3 max-w-4xl text-5xl font-bold tracking-tight md:text-7xl">
            A smart dairy commerce platform for serious sellers
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
            Lactora lets dairy farms, local milk suppliers, paneer makers, and
            ghee brands sell directly to customers with product catalogues,
            order visibility, customer checkout, and role-wise seller tools.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/vendor/dashboard"
              className="rounded-full bg-green-500 px-7 py-4 font-semibold text-black transition hover:bg-green-400"
            >
              Open Vendor Dashboard
            </Link>
            <Link
              href="/vendors"
              className="rounded-full border border-white/10 px-7 py-4 font-semibold transition hover:bg-white/10"
            >
              View Vendors
            </Link>
          </div>
        </div>

        <aside className="rounded-lg border border-white/10 bg-zinc-900 p-8">
          <h2 className="text-3xl font-bold">Seller Flow</h2>
          <div className="mt-8 grid gap-5">
            {steps.map((step) => (
              <div key={step} className="flex gap-3">
                <CheckCircle2 className="mt-1 text-green-400" size={20} />
                <p className="text-zinc-300">{step}</p>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <section className="mx-auto mt-16 grid max-w-7xl gap-6 px-0 md:grid-cols-3">
        {benefits.map((benefit) => (
          <article
            key={benefit.title}
            className="rounded-lg border border-white/10 bg-zinc-900 p-6"
          >
            <benefit.icon className="text-green-400" size={30} />
            <h2 className="mt-5 text-2xl font-semibold">{benefit.title}</h2>
            <p className="mt-3 leading-relaxed text-zinc-400">
              {benefit.text}
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}
