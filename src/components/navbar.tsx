"use client";

import Link from "next/link";
import { useState } from "react";

import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

export default function Navbar() {

  const [open, setOpen] = useState(false);

  const cartItems = useSelector(
    (state: RootState) => state.cart.items
  );

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight text-green-400"
        >
          MilkoHub
        </Link>

        {/* Desktop Menu */}
        <div className="hidden items-center gap-8 text-sm text-zinc-300 md:flex">

          <Link
            href="/"
            className="transition hover:text-white"
          >
            Home
          </Link>

          <Link
            href="/products"
            className="transition hover:text-white"
          >
            Products
          </Link>

          <Link
            href="/about"
            className="transition hover:text-white"
          >
            About
          </Link>

          <Link
            href="/contact"
            className="transition hover:text-white"
          >
            Contact
          </Link>

        </div>

        {/* Cart Count */}
        <div className="hidden rounded-full bg-green-500 px-4 py-2 text-sm font-semibold text-black md:block">
          Cart ({cartItems.length})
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

          <div className="flex flex-col gap-6 px-6 py-6 text-zinc-300">

            <Link href="/">
              Home
            </Link>

            <Link href="/products">
              Products
            </Link>

            <Link href="/about">
              About
            </Link>

            <Link href="/contact">
              Contact
            </Link>

            {/* Mobile Cart */}
            <div className="w-fit rounded-full bg-green-500 px-4 py-2 text-sm font-semibold text-black">
              Cart ({cartItems.length})
            </div>

          </div>

        </div>
      )}

    </nav>
  );
}