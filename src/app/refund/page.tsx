const rules = [
  "Refund or replacement requests should be raised as soon as possible after delivery with order details and clear product photos where applicable.",
  "Incorrect, damaged, leaked, expired, or visibly spoiled products may be eligible for replacement, wallet adjustment, or refund after review.",
  "Fresh and perishable dairy items are generally not returnable after successful delivery unless there is a verified quality, damage, or fulfilment issue.",
  "Refunds for prepaid orders are usually processed back to the original payment method after approval by Lactora or the payment provider.",
  "Cash on delivery refunds may be handled through replacement, store credit, bank transfer, or another supported method.",
  "Orders cancelled before dispatch may be eligible for refund. Orders already packed or dispatched may be subject to vendor and freshness restrictions.",
];

export default function RefundPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-20 text-white">
      <section className="mx-auto max-w-4xl">
        <p className="text-green-400">Customer Care</p>
        <h1 className="mt-3 text-5xl font-bold tracking-tight">
          Cancellation And Refund Policy
        </h1>
        <p className="mt-5 leading-relaxed text-zinc-400">
          Lactora handles dairy refunds with freshness, hygiene, and fairness
          in mind. This policy applies to customer purchases made through the
          marketplace.
        </p>

        <div className="mt-10 space-y-4">
          {rules.map((rule, index) => (
            <article
              key={rule}
              className="grid gap-4 rounded-lg border border-white/10 bg-zinc-900 p-5 sm:grid-cols-[48px_1fr]"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-green-500/10 font-bold text-green-400">
                {index + 1}
              </span>
              <p className="leading-relaxed text-zinc-300">{rule}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
