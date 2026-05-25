"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

import ProductCard from "@/components/product-card";
import { ApiProduct, fetchProducts } from "@/lib/api";

const categories = [
  "All",
  "Milk",
  "Ghee",
  "Paneer",
  "Curd",
  "Butter",
];

function ProductsContent() {
  const [search, setSearch] = useState("");
  const searchParams = useSearchParams();
  const vendorId = Number(searchParams.get("vendor") || 0);
  const categoryFromUrl = searchParams.get("category") || "All";
  const initialCategory = categories.includes(categoryFromUrl)
    ? categoryFromUrl
    : "All";
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [status, setStatus] = useState("Loading products...");

  useEffect(() => {
    let cancelled = false;

    const timeout = window.setTimeout(() => {
      setStatus("Loading products...");

      fetchProducts({
        search,
        category: selectedCategory,
        vendorId: vendorId || undefined,
      })
        .then((data) => {
          if (cancelled) return;

          setProducts(data.products);
          setStatus("");
        })
        .catch(() => {
          if (cancelled) return;

          setProducts([]);
          setStatus("Backend is not reachable. Start the backend server first.");
        });
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
    };
  }, [search, selectedCategory, vendorId]);

  return (

    <main className="min-h-screen bg-black px-6 py-20 text-white">

      <div className="mx-auto max-w-7xl">

        {/* Heading */}

        <div className="mb-14 grid gap-8 lg:grid-cols-[1fr_360px] lg:items-end">
          <div>

          <p className="text-green-400">
            Premium Dairy Collection
          </p>

          <h1 className="mt-3 text-5xl font-bold tracking-tight md:text-7xl">
            Explore Products
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-zinc-400">

            Fresh milk, paneer, curd,
            ghee and farm dairy products
            directly from trusted farms.

          </p>
          </div>

          <div className="rounded-lg border border-white/10 bg-zinc-900 p-5">
            <p className="text-sm text-zinc-400">Marketplace assurance</p>
            <p className="mt-2 text-2xl font-semibold">
              Verified sellers, clear units, live stock, and secure checkout.
            </p>
          </div>

        </div>

        {/* Search */}

        <div className="mb-10">

          <input
            type="text"
            placeholder="Search dairy products..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full rounded-2xl border border-white/10 bg-zinc-900 px-6 py-4 text-white outline-none transition focus:border-green-500"
          />

        </div>

        {/* Categories */}

        <div className="mb-14 flex flex-wrap gap-4">

          {categories.map((category) => (

            <button
              key={category}
              onClick={() =>
                setSelectedCategory(category)
              }
              className={`rounded-full px-6 py-3 text-sm font-medium transition

              ${
                selectedCategory === category

                  ? "bg-green-500 text-black"

                  : "border border-white/10 bg-zinc-900 text-white hover:bg-zinc-800"
              }`}
            >

              {category}

            </button>

          ))}

        </div>

        {/* Products Grid */}

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {status ? (
            <div className="rounded-lg border border-white/10 bg-zinc-900 p-8 sm:col-span-2">
              <p className="text-zinc-300">{status}</p>
            </div>
          ) : products.length === 0 ? (
            <div className="rounded-lg border border-white/10 bg-zinc-900 p-8 sm:col-span-2">
              <h2 className="text-2xl font-semibold">No products found</h2>
              <p className="mt-3 text-zinc-400">
                New vendor and admin uploads will appear here.
              </p>
            </div>
          ) : (
            products.map((product) => (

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

      </div>

    </main>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-black px-6 py-20 text-white">Loading products...</main>}>
      <ProductsContent />
    </Suspense>
  );
}
