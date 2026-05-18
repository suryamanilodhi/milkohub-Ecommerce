"use client";

import { motion } from "framer-motion";

import Navbar from "@/components/navbar";
import ProductCard from "@/components/product-card";
import Categories from "@/components/categories";
import Footer from "@/components/footer";
import Stats from "@/components/stats";
import Testimonials from "@/components/testimonials";
import CtaBanner from "@/components/cta-banner";
import { products } from "@/data/products";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">

      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">

        {/* Background Glow */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(34,197,94,0.15),transparent_40%)]" />

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 text-center"
        >

          <p className="mb-6 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 text-sm text-green-300">
            Fresh Dairy Delivered Daily
          </p>

          <h1 className="max-w-5xl text-6xl font-bold tracking-tight text-white md:text-8xl">
            Premium Dairy Products
            For Modern Families
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-zinc-400">
            Buy fresh milk, paneer, curd, ghee and farm products
            directly from trusted dairy farms with fast doorstep delivery.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">

            <button className="rounded-full bg-green-500 px-8 py-4 font-semibold text-black transition hover:scale-105 hover:bg-green-400">
              Shop Now
            </button>

            <button className="rounded-full border border-white/10 px-8 py-4 font-semibold text-white transition hover:bg-white/10">
              Explore Products
            </button>

          </div>

        </motion.div>

      </section>

      {/* Products Section */}
      <section className="mx-auto max-w-7xl px-6 py-24">

        <div className="mb-14">

          <p className="text-green-400">
            Our Products
          </p>

          <h2 className="mt-2 text-5xl font-bold tracking-tight">
            Fresh Dairy Collection
          </h2>

        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {products.map((product) => (
        <ProductCard
  key={product.id}
  id={product.id}
  name={product.name}
  price={product.price}
  image={product.image}
/>
          ))}

        </div>

      </section>

<Stats />

<Categories />

<Testimonials />

<CtaBanner />

<Footer />

    </main>
  );
}