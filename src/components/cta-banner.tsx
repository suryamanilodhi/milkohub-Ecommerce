export default function CtaBanner() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">

      <div className="relative overflow-hidden rounded-[40px] border border-green-500/20 bg-green-500/10 px-10 py-20 text-center">

        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(34,197,94,0.25),transparent_50%)]" />

        <p className="text-green-400">
          Start Your Healthy Journey
        </p>

        <h2 className="mx-auto mt-4 max-w-4xl text-5xl font-bold tracking-tight">
          Fresh Dairy Delivered
          Every Morning
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
          Join thousands of families using MilkoHub for premium
          dairy subscriptions and farm fresh products.
        </p>

        <button className="mt-10 rounded-full bg-green-500 px-8 py-4 font-semibold text-black transition hover:scale-105 hover:bg-green-400">
          Get Started
        </button>

      </div>

    </section>
  );
}