export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black">

      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-16 md:flex-row md:justify-between">

        <div>

          <h2 className="text-3xl font-bold tracking-tight text-green-400">
            MilkoHub
          </h2>

          <p className="mt-4 max-w-sm text-zinc-400">
            Premium dairy ecommerce platform delivering fresh
            milk products directly from trusted farms.
          </p>

        </div>

        <div className="grid grid-cols-2 gap-10 text-sm text-zinc-400">

          <div>
            <h3 className="mb-4 font-semibold text-white">
              Company
            </h3>

            <div className="space-y-3">
              <p>About</p>
              <p>Products</p>
              <p>Contact</p>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">
              Services
            </h3>

            <div className="space-y-3">
              <p>Subscriptions</p>
              <p>Farm Delivery</p>
              <p>Organic Products</p>
            </div>
          </div>

        </div>

      </div>

    </footer>
  );
}