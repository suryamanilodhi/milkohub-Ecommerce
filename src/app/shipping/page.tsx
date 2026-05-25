import { Clock, MapPin, PackageCheck, PhoneCall } from "lucide-react";

const policies = [
  {
    icon: MapPin,
    title: "Service availability",
    text: "Delivery depends on vendor coverage, product freshness windows, and city or pincode support. If a location is unavailable, support can help with alternatives.",
  },
  {
    icon: Clock,
    title: "Delivery windows",
    text: "Most local dairy orders are planned for same-day or next-morning fulfilment. Exact timing may vary by route, stock, and payment confirmation.",
  },
  {
    icon: PackageCheck,
    title: "Packaging",
    text: "Vendors must pack items hygienically and appropriately for dairy freshness. Customers should refrigerate perishable products immediately after delivery.",
  },
  {
    icon: PhoneCall,
    title: "Failed delivery",
    text: "If the customer is unreachable or the address is incomplete, delivery may be delayed, cancelled, or charged again depending on vendor policy.",
  },
];

export default function ShippingPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-20 text-white">
      <section className="mx-auto max-w-5xl">
        <p className="text-green-400">Delivery</p>
        <h1 className="mt-3 text-5xl font-bold tracking-tight">
          Shipping And Delivery Policy
        </h1>
        <p className="mt-5 max-w-3xl leading-relaxed text-zinc-400">
          Lactora is built for local, freshness-sensitive dairy delivery.
          Delivery options, fees, and timings are shown during checkout wherever
          available.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {policies.map((policy) => (
            <article
              key={policy.title}
              className="rounded-lg border border-white/10 bg-zinc-900 p-6"
            >
              <policy.icon className="text-green-400" size={28} />
              <h2 className="mt-5 text-2xl font-semibold">{policy.title}</h2>
              <p className="mt-3 leading-relaxed text-zinc-400">
                {policy.text}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
