"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import Categories from "@/components/categories";
import CtaBanner from "@/components/cta-banner";
import Features from "@/components/features";
import ProductCard from "@/components/product-card";
import Stats from "@/components/stats";
import Testimonials from "@/components/testimonials";
import { ApiProduct, fetchProducts } from "@/lib/api";

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<ApiProduct[]>([]);

  useEffect(() => {
    fetchProducts()
      .then(({ products }) => setFeaturedProducts(products.slice(0, 4)))
      .catch(() => setFeaturedProducts([]));
  }, []);

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="relative overflow-hidden border-b border-white/10 bg-zinc-950">
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mx-auto flex min-h-[calc(100vh-73px)] max-w-7xl flex-col items-center justify-center px-6 py-20 text-center"
        >
          <p className="mb-6 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 text-sm text-green-300">
            Lactora - Smart Dairy Commerce Platform
          </p>

          <h1 className="max-w-5xl text-5xl font-bold tracking-tight text-white md:text-7xl">
            Buy and sell fresh dairy with one trusted platform
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-zinc-400">
            Lactora connects households, dairy farms, local suppliers, and
            admins in a clear commerce flow for milk, paneer, curd, ghee, and
            butter with seller transparency, secure checkout, and delivery
            support.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/products"
              className="rounded-full bg-green-500 px-8 py-4 font-semibold text-black transition hover:scale-105 hover:bg-green-400"
            >
              Shop Now
            </Link>

            <Link
              href="/about"
              className="rounded-full border border-white/10 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              What Is Lactora
            </Link>
          </div>
        </motion.div>
      </section>

      <Features />

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-14">
          <p className="text-green-400">Featured Products</p>
          <h2 className="mt-2 text-5xl font-bold tracking-tight">
            Fresh Picks From The Marketplace
          </h2>
          <p className="mt-4 max-w-2xl text-zinc-400">
            Live products from vendor and admin uploads appear here
            automatically.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.length === 0 ? (
            <div className="rounded-lg border border-white/10 bg-zinc-900 p-8 md:col-span-2">
              <h3 className="text-2xl font-semibold">No products listed yet</h3>
              <p className="mt-3 text-zinc-400">
                Vendor and admin uploads will appear here automatically.
              </p>
            </div>
          ) : (
            featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                vendorId={product.vendorId}
                vendorName={product.vendor.farmName}
                name={product.name}
                price={product.price}
                image={product.image}
                unit={product.unit}
              />
            ))
          )}
        </div>
      </section>

      <Stats />
      <Categories />
      <Testimonials />
      <CtaBanner />
    </main>
  );
}
