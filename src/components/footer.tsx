import Link from "next/link";

export default function Footer() {
  const companyLinks = [
    { href: "/about", label: "About" },
    { href: "/products", label: "Products" },
    { href: "/vendors", label: "Vendors" },
    { href: "/contacts", label: "Contact" },
  ];
  const serviceLinks = [
    { href: "/products?category=Milk", label: "Fresh Milk" },
    { href: "/vendors", label: "Farm Delivery" },
    { href: "/sell", label: "Sell on Lactora" },
  ];
  const legalLinks = [
    { href: "/terms", label: "Terms" },
    { href: "/privacy", label: "Privacy" },
    { href: "/shipping", label: "Shipping" },
    { href: "/refund", label: "Refunds" },
  ];

  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1.2fr_2fr]">
        <div>

          <h2 className="text-3xl font-bold tracking-tight text-green-400">
            Lactora
          </h2>

          <p className="mt-4 max-w-sm text-zinc-400">
            Smart dairy commerce platform for fresh products, trusted local
            sellers, secure checkout, and organized delivery workflows.
          </p>

        </div>

        <div className="grid gap-10 text-sm text-zinc-400 sm:grid-cols-3">

          <div>
            <h3 className="mb-4 font-semibold text-white">
              Company
            </h3>

            <div className="space-y-3">
              {companyLinks.map((link) => (
                <Link key={link.href} href={link.href} className="block transition hover:text-white">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">
              Services
            </h3>

            <div className="space-y-3">
              {serviceLinks.map((link) => (
                <Link key={link.href} href={link.href} className="block transition hover:text-white">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">
              Legal
            </h3>

            <div className="space-y-3">
              {legalLinks.map((link) => (
                <Link key={link.href} href={link.href} className="block transition hover:text-white">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

        </div>

      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 Lactora. All rights reserved.</p>
          <p>Smart dairy commerce for customers, sellers, and admins.</p>
        </div>
      </div>

    </footer>
  );
}
