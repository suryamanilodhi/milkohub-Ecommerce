import { CreditCard, Leaf, Milk, Truck } from "lucide-react";

const features = [
  {
    title: "Farm Fresh",
    desc: "Source milk products from accountable local vendors and farms.",
    icon: Milk,
  },
  {
    title: "Fast Delivery",
    desc: "Designed for city-wise dairy fulfilment and daily delivery routes.",
    icon: Truck,
  },
  {
    title: "Pure Products",
    desc: "Clear product details, units, stock, and seller information.",
    icon: Leaf,
  },
  {
    title: "Secure Payments",
    desc: "Checkout support for online payments and cash on delivery workflows.",
    icon: CreditCard,
  },
];

export default function Features() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="mb-16 text-center">
        <p className="text-green-400">Why Choose Us</p>
        <h2 className="mt-4 text-5xl font-bold tracking-tight">
          Premium Dairy Experience
        </h2>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="rounded-lg border border-white/10 bg-zinc-900 p-8 transition hover:-translate-y-2 hover:border-green-500/30"
          >
            <feature.icon className="text-green-400" size={42} />
            <h3 className="mt-6 text-2xl font-bold">{feature.title}</h3>
            <p className="mt-4 leading-relaxed text-zinc-400">
              {feature.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
