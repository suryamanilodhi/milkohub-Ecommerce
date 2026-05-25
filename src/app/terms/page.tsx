import Link from "next/link";

const sections = [
  {
    title: "1. Platform role",
    text: "Lactora connects customers with dairy vendors. Product quality, lawful labelling, stock accuracy, packaging, and dispatch are the responsibility of the seller listing the product. Lactora may moderate listings, restrict accounts, or cancel orders to protect customers and marketplace trust.",
  },
  {
    title: "2. Accounts",
    text: "Customers and vendors must provide accurate name, phone, email, address, and business details. You are responsible for keeping your login details safe and for all activity under your account.",
  },
  {
    title: "3. Orders and pricing",
    text: "Prices, stock, delivery availability, taxes, and fees may change before checkout. An order is confirmed only after the platform or vendor accepts it and payment requirements are completed.",
  },
  {
    title: "4. Payments",
    text: "Lactora may support Razorpay, UPI, cards, wallets, net banking, and cash on delivery depending on availability. Failed, reversed, or suspicious payments may lead to order cancellation.",
  },
  {
    title: "5. Delivery",
    text: "Delivery timelines are estimates and can be affected by weather, traffic, product availability, address issues, or local service limits. Customers must provide reachable phone numbers and complete addresses.",
  },
  {
    title: "6. Fresh dairy products",
    text: "Many dairy items are perishable. Customers should inspect products at delivery and store them as recommended. Vendors must maintain hygiene, safe packaging, and applicable food standards.",
  },
  {
    title: "7. Cancellations and refunds",
    text: "Cancellations, replacements, and refunds are handled according to the refund policy, product condition, payment method, and dispatch status. Perishable items may not be eligible after successful delivery unless defective, damaged, expired, or incorrect.",
  },
  {
    title: "8. Prohibited use",
    text: "Do not misuse the platform, upload false product information, attempt payment fraud, copy platform content without permission, interfere with service security, or harass customers, vendors, delivery staff, or support teams.",
  },
  {
    title: "9. Limitation of liability",
    text: "To the maximum extent permitted by law, Lactora is not liable for indirect losses, business interruption, spoilage caused by customer storage, or vendor-side claims beyond the value of the affected order.",
  },
  {
    title: "10. Updates",
    text: "These terms may be updated as marketplace features, payment methods, or legal requirements change. Continued use of Lactora means you accept the latest terms shown on this page.",
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-20 text-white">
      <section className="mx-auto max-w-4xl">
        <p className="text-green-400">Legal</p>
        <h1 className="mt-3 text-5xl font-bold tracking-tight">
          Terms And Conditions
        </h1>
        <p className="mt-5 text-zinc-400">
          Last updated: May 24, 2026. These terms apply to customers, vendors,
          admins, and visitors using Lactora.
        </p>

        <div className="mt-10 space-y-5">
          {sections.map((section) => (
            <article
              key={section.title}
              className="rounded-lg border border-white/10 bg-zinc-900 p-6"
            >
              <h2 className="text-2xl font-semibold">{section.title}</h2>
              <p className="mt-3 leading-relaxed text-zinc-400">
                {section.text}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-lg border border-green-500/20 bg-green-500/10 p-6">
          <h2 className="text-2xl font-semibold">Need help?</h2>
          <p className="mt-3 text-zinc-300">
            For order support, vendor onboarding, or policy questions, contact
            the Lactora team.
          </p>
          <Link
            href="/contacts"
            className="mt-5 inline-flex rounded-full bg-green-500 px-6 py-3 font-semibold text-black transition hover:bg-green-400"
          >
            Contact Support
          </Link>
        </div>
      </section>
    </main>
  );
}
