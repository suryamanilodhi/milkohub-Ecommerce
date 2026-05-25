import Link from "next/link";
import { Clock, Mail, MapPin, MessageSquare, Phone } from "lucide-react";

const contactMethods = [
  {
    icon: Phone,
    label: "Customer Care",
    value: "+91 98765 43210",
    detail: "Order help, delivery updates, and product questions.",
  },
  {
    icon: Mail,
    label: "Email",
    value: "support@lactora.local",
    detail: "Vendor onboarding, partnerships, and support requests.",
  },
  {
    icon: MapPin,
    label: "Service Area",
    value: "Local dairy delivery network",
    detail: "Built for city-wise fresh dairy fulfillment.",
  },
  {
    icon: Clock,
    label: "Support Hours",
    value: "7:00 AM - 9:00 PM",
    detail: "Daily support for customers, vendors, and admins.",
  },
];

const supportTopics = [
  "Order tracking and delivery updates",
  "Vendor registration and farm verification",
  "Refund, replacement, and freshness concerns",
  "Admin support for marketplace operations",
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-20 text-white">
      <section className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-green-400">Contact Lactora</p>
          <h1 className="mt-3 text-5xl font-bold tracking-tight md:text-7xl">
            Fast support for fresh dairy commerce
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
            Reach the marketplace team for customer orders, vendor onboarding,
            delivery questions, and admin operations.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/products"
              className="rounded-full bg-green-500 px-7 py-4 font-semibold text-black transition hover:bg-green-400"
            >
              Shop Products
            </Link>
            <Link
              href="/sell"
              className="rounded-full border border-white/10 px-7 py-4 font-semibold transition hover:bg-white/10"
            >
              Become A Vendor
            </Link>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {contactMethods.map((method) => (
            <article
              key={method.label}
              className="rounded-lg border border-white/10 bg-zinc-900 p-6"
            >
              <method.icon className="text-green-400" size={26} />
              <p className="mt-5 text-sm text-zinc-400">{method.label}</p>
              <h2 className="mt-2 text-2xl font-bold">{method.value}</h2>
              <p className="mt-3 leading-relaxed text-zinc-400">
                {method.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 grid max-w-7xl gap-8 lg:grid-cols-[420px_1fr]">
        <div className="rounded-lg border border-white/10 bg-zinc-900 p-8">
          <MessageSquare className="text-green-400" size={30} />
          <h2 className="mt-5 text-3xl font-bold">What we can help with</h2>
          <p className="mt-4 leading-relaxed text-zinc-400">
            Share your order number, account email, phone number, and product
            photos when reporting an order issue so support can respond faster.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {supportTopics.map((topic) => (
            <div
              key={topic}
              className="rounded-lg border border-white/10 bg-zinc-900 p-5 text-zinc-300"
            >
              {topic}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
