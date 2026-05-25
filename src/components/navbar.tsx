"use client";

import Link from "next/link";
import {
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  ShieldCheck,
  ShoppingCart,
  Store,
  User,
  X,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";

import AuthModal from "@/components/auth-modal";
import { useAuth } from "@/lib/auth";
import { RootState } from "@/redux/store";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/vendors", label: "Vendors" },
  { href: "/sell", label: "Sell" },
  { href: "/about", label: "About" },
  { href: "/contacts", label: "Contact" },
];

const roleLabels = {
  CUSTOMER: "Customer",
  VENDOR: "Vendor",
  ADMIN: "Admin",
};

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, logout, user } = useAuth();
  const [open, setOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const profileRef = useRef<HTMLDivElement>(null);

  const cartItems = useSelector((state: RootState) => state.cart.items);
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
  const vendorName = user?.vendorProfile?.farmName || user?.farmName;
  const initials = user ? getInitials(user.name) || <User size={18} /> : null;

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (!profileRef.current?.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, []);

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    setOpen(false);

    if (
      pathname.startsWith("/admin") ||
      pathname.startsWith("/vendor/dashboard") ||
      pathname.startsWith("/checkout")
    ) {
      router.push("/");
    }
  };

  const handleSearch = () => {
    const query = search.trim();

    if (!query) return;

    router.push(`/search?q=${encodeURIComponent(query)}`);
    setSearch("");
    setOpen(false);
  };

  return (
    <>
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-3xl font-bold tracking-tight text-green-400">
            Lactora
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-zinc-300 transition hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <div className="flex items-center gap-3 rounded-full border border-white/10 bg-zinc-900 px-4 py-2">
              <input
                type="text"
                placeholder="Search dairy products..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") handleSearch();
                }}
                className="w-44 bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
              />

              <button
                type="button"
                aria-label="Search products"
                onClick={handleSearch}
                className="text-green-400 transition hover:text-green-300"
              >
                <Search size={18} />
              </button>
            </div>

            {isAuthenticated && user ? (
              <div ref={profileRef} className="relative">
                <button
                  type="button"
                  aria-label="Open profile menu"
                  onClick={() => setProfileOpen((value) => !value)}
                  className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-zinc-900 py-1.5 pl-1.5 pr-3 text-left text-white transition hover:border-green-500/60 hover:bg-zinc-800"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-green-500 text-sm font-bold text-black">
                    {initials}
                  </span>
                  <span className="max-w-32 truncate text-sm font-semibold">{user.name}</span>
                  <ChevronDown
                    size={16}
                    className={`text-zinc-400 transition ${profileOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 top-14 w-80 overflow-hidden rounded-lg border border-white/10 bg-zinc-950 shadow-2xl shadow-black/50">
                    <div className="border-b border-white/10 p-5">
                      <div className="flex items-center gap-4">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-base font-bold text-black">
                          {initials}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-white">{user.name}</p>
                          <p className="truncate text-sm text-zinc-400">{user.email}</p>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        <span className="rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-300">
                          {roleLabels[user.role]}
                        </span>
                        {vendorName && (
                          <span className="max-w-full truncate rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-300">
                            {vendorName}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-2">
                      {user.role === "ADMIN" && (
                        <Link
                          href="/admin"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-zinc-300 transition hover:bg-white/10 hover:text-white"
                        >
                          <ShieldCheck size={18} />
                          Admin dashboard
                        </Link>
                      )}

                      {user.role === "VENDOR" && (
                        <Link
                          href="/vendor/dashboard"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-zinc-300 transition hover:bg-white/10 hover:text-white"
                        >
                          <Store size={18} />
                          Vendor dashboard
                        </Link>
                      )}

                      <Link
                        href="/orders"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-zinc-300 transition hover:bg-white/10 hover:text-white"
                      >
                        <LayoutDashboard size={18} />
                        My orders
                      </Link>

                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-red-300 transition hover:bg-red-500/10 hover:text-red-200"
                      >
                        <LogOut size={18} />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                aria-label="Open login"
                onClick={() => setAuthOpen(true)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white transition hover:bg-white/10"
              >
                <User size={18} />
              </button>
            )}

            <Link
              href="/cart"
              className="inline-flex items-center gap-2 rounded-full bg-green-500 px-5 py-2 text-sm font-semibold text-black transition hover:bg-green-400"
            >
              <ShoppingCart size={18} />
              {totalItems}
            </Link>
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen(!open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white md:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <div className="border-t border-white/10 bg-black md:hidden">
            <div className="flex flex-col gap-5 px-6 py-6">
              <div className="flex items-center gap-3 rounded-full border border-white/10 bg-zinc-900 px-4 py-3">
                <input
                  type="text"
                  placeholder="Search..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") handleSearch();
                  }}
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
                />

                <button
                  type="button"
                  aria-label="Search products"
                  onClick={handleSearch}
                  className="text-green-400"
                >
                  <Search size={18} />
                </button>
              </div>

              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-zinc-300"
                >
                  {link.label}
                </Link>
              ))}

              {isAuthenticated && user ? (
                <div className="rounded-lg border border-white/10 bg-zinc-950 p-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-green-500 font-bold text-black">
                      {initials}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-white">{user.name}</p>
                      <p className="truncate text-sm text-zinc-400">{user.email}</p>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-2">
                    <p className="text-xs font-semibold uppercase text-green-400">
                      {roleLabels[user.role]}
                    </p>
                    {vendorName && <p className="text-sm text-zinc-300">{vendorName}</p>}

                    {user.role === "ADMIN" && (
                      <Link
                        href="/admin"
                        onClick={() => setOpen(false)}
                        className="mt-2 rounded-lg border border-white/10 px-4 py-2 text-sm text-white"
                      >
                        Admin dashboard
                      </Link>
                    )}

                    {user.role === "VENDOR" && (
                      <Link
                        href="/vendor/dashboard"
                        onClick={() => setOpen(false)}
                        className="mt-2 rounded-lg border border-white/10 px-4 py-2 text-sm text-white"
                      >
                        Vendor dashboard
                      </Link>
                    )}

                    <Link
                      href="/orders"
                      onClick={() => setOpen(false)}
                      className="mt-2 rounded-lg border border-white/10 px-4 py-2 text-sm text-white"
                    >
                      My orders
                    </Link>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="mt-2 rounded-lg bg-red-500/10 px-4 py-2 text-left text-sm font-semibold text-red-200"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setAuthOpen(true)}
                  className="w-fit rounded-full border border-white/10 px-5 py-2 text-sm text-white transition hover:bg-white/10"
                >
                  Login
                </button>
              )}

              <Link
                href="/cart"
                onClick={() => setOpen(false)}
                className="w-fit rounded-full bg-green-500 px-5 py-2 text-sm font-semibold text-black"
              >
                Cart ({totalItems})
              </Link>
            </div>
          </div>
        )}
      </nav>

      <AuthModal open={authOpen} setOpen={setAuthOpen} />
    </>
  );
}
