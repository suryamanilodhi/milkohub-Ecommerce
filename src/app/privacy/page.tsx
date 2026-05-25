const items = [
  {
    title: "Information we collect",
    text: "We collect account details, contact information, delivery addresses, vendor business details, order history, payment references, support messages, and device or usage data needed to operate the marketplace.",
  },
  {
    title: "How we use information",
    text: "Data is used to create accounts, process orders, coordinate delivery, support customers and vendors, prevent misuse, improve marketplace reliability, and meet legal or tax obligations.",
  },
  {
    title: "Payments",
    text: "Online payments may be processed by third-party payment providers such as Razorpay. Lactora stores payment references and statuses, not full card or banking credentials.",
  },
  {
    title: "Sharing",
    text: "Customer delivery and order details may be shared with the relevant vendor and delivery operations. We may share limited information with service providers, legal authorities, or fraud-prevention partners when required.",
  },
  {
    title: "Retention",
    text: "We keep information for as long as needed for marketplace operations, dispute handling, accounting, compliance, and security. You may request account help through the contact page.",
  },
  {
    title: "Security",
    text: "We use reasonable technical and operational safeguards, but no internet service can guarantee absolute security. Users should keep passwords private and report suspicious activity quickly.",
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-20 text-white">
      <section className="mx-auto max-w-4xl">
        <p className="text-green-400">Privacy</p>
        <h1 className="mt-3 text-5xl font-bold tracking-tight">
          Privacy Policy
        </h1>
        <p className="mt-5 leading-relaxed text-zinc-400">
          Last updated: May 24, 2026. This policy explains how Lactora handles
          personal and marketplace information for customers, vendors, and
          admins.
        </p>

        <div className="mt-10 grid gap-5">
          {items.map((item) => (
            <article
              key={item.title}
              className="rounded-lg border border-white/10 bg-zinc-900 p-6"
            >
              <h2 className="text-2xl font-semibold">{item.title}</h2>
              <p className="mt-3 leading-relaxed text-zinc-400">{item.text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
