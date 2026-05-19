"use client";

import Link from "next/link";

import { useState } from "react";

import { useSelector } from "react-redux";

import { RootState } from "@/redux/store";

import AuthModal from "./auth-modal";

import { useRouter } from "next/navigation";

export default function Navbar() {

  const router = useRouter();

  const [open, setOpen] = useState(false);

  const [authOpen, setAuthOpen] =
    useState(false);

  const [search, setSearch] =
    useState("");

  const cartItems = useSelector(
    (state: RootState) => state.cart.items
  );

  const totalItems = cartItems.reduce(
    (total, item) =>
      total + item.quantity,
    0
  );

  const handleSearch = () => {

    if (!search.trim()) return;

    router.push(
      `/search?q=${search}`
    );

    setSearch("");
  };

  return (

    <>

      <nav className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          {/* Logo */}

          <Link
            href="/"
            className="text-3xl font-bold tracking-tight text-green-400"
          >
            MilkoHub
          </Link>

          {/* Desktop Menu */}

          <div className="hidden items-center gap-8 md:flex">

            <Link
              href="/"
              className="text-sm text-zinc-300 transition hover:text-white"
            >
              Home
            </Link>

            <Link
              href="/products"
              className="text-sm text-zinc-300 transition hover:text-white"
            >
              Products
            </Link>

            <Link
              href="/about"
              className="text-sm text-zinc-300 transition hover:text-white"
            >
              About
            </Link>

            <Link
              href="/contact"
              className="text-sm text-zinc-300 transition hover:text-white"
            >
              Contact
            </Link>

          </div>

          {/* Right Side */}

          <div className="hidden items-center gap-4 md:flex">

            {/* Search */}

            <div className="flex items-center gap-3 rounded-full border border-white/10 bg-zinc-900 px-4 py-2">

              <input
                type="text"
                placeholder="Search dairy products..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                onKeyDown={(e) => {

                  if (e.key === "Enter") {

                    handleSearch();
                  }
                }}
                className="w-44 bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
              />

              <button
                onClick={handleSearch}
                className="text-sm font-medium text-green-400 transition hover:text-green-300"
              >
                Search
              </button>

            </div>

            {/* Login */}

            <button
              onClick={() =>
                setAuthOpen(true)
              }
              className="rounded-full border border-white/10 px-5 py-2 text-sm text-white transition hover:bg-white/10"
            >
              Login
            </button>

            {/* Cart */}

            <Link
              href="/cart"
              className="rounded-full bg-green-500 px-5 py-2 text-sm font-semibold text-black transition hover:bg-green-400"
            >
              Cart ({totalItems})
            </Link>

          </div>

          {/* Mobile Button */}

          <button
            onClick={() => setOpen(!open)}
            className="text-3xl text-white md:hidden"
          >
            ☰
          </button>

        </div>

        {/* Mobile Menu */}

        {open && (

          <div className="border-t border-white/10 bg-black md:hidden">

            <div className="flex flex-col gap-5 px-6 py-6">

              {/* Mobile Search */}

              <div className="flex items-center gap-3 rounded-full border border-white/10 bg-zinc-900 px-4 py-3">

                <input
                  type="text"
                  placeholder="Search..."
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
                />

                <button
                  onClick={handleSearch}
                  className="text-green-400"
                >
                  Search
                </button>

              </div>

              <Link
                href="/"
                className="text-zinc-300"
              >
                Home
              </Link>

              <Link
                href="/products"
                className="text-zinc-300"
              >
                Products
              </Link>

              <Link
                href="/about"
                className="text-zinc-300"
              >
                About
              </Link>

              <Link
                href="/contact"
                className="text-zinc-300"
              >
                Contact
              </Link>

              <button
                onClick={() =>
                  setAuthOpen(true)
                }
                className="w-fit rounded-full border border-white/10 px-5 py-2 text-sm text-white transition hover:bg-white/10"
              >
                Login
              </button>

              <Link
                href="/cart"
                className="w-fit rounded-full bg-green-500 px-5 py-2 text-sm font-semibold text-black"
              >
                Cart ({totalItems})
              </Link>

            </div>

          </div>

        )}

      </nav>

      {/* Auth Modal */}

      <AuthModal
        open={authOpen}
        setOpen={setAuthOpen}
      />

    </>

  );
}