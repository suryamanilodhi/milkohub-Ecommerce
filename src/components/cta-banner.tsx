import Link from "next/link";

export default function CtaBanner() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="relative overflow-hidden rounded-lg border border-green-500/20 bg-zinc-950 px-10 py-20 text-center">
        <p className="text-green-400">Start Your Healthy Journey</p>

        <h2 className="mx-auto mt-4 max-w-4xl text-5xl font-bold tracking-tight">
          Fresh Dairy Delivered Every Morning
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
          Shop from active sellers, save your cart, pay securely, and manage
          fresh dairy orders from one marketplace.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/products"
            className="inline-flex rounded-full bg-green-500 px-8 py-4 font-semibold text-black transition hover:bg-green-400"
          >
            Shop Products
          </Link>
          <Link
            href="/sell"
            className="inline-flex rounded-full border border-white/10 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
          >
            Start Selling
          </Link>
        </div>
      </div>
    </section>
  );
}
