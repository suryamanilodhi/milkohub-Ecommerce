"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import ProductCard from "@/components/product-card";
import { ApiProduct, fetchProducts } from "@/lib/api";

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [status, setStatus] = useState("Loading results...");

  useEffect(() => {
    fetchProducts({ search: query })
      .then((data) => {
        setProducts(data.products);
        setStatus("");
      })
      .catch(() => {
        setProducts([]);
        setStatus("Backend is not reachable. Start the backend server first.");
      });
  }, [query]);

  return (
    <>
      <p className="mt-4 text-zinc-400">
        {query ? (
          <>
            Showing results for <span className="text-green-400">{query}</span>
          </>
        ) : (
          "Search from the navigation bar to find dairy products."
        )}
      </p>

      <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {status ? (
          <div className="rounded-lg border border-white/10 bg-zinc-900 p-8 md:col-span-2">
            <p className="text-zinc-300">{status}</p>
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-lg border border-white/10 bg-zinc-900 p-8 md:col-span-2">
            <h2 className="text-2xl font-semibold">No products found</h2>
            <p className="mt-3 text-zinc-400">
              Try searching for milk, ghee, paneer, curd, or butter.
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
    </>
  );
}

export default function SearchPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-20 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="text-green-400">Product Search</p>
        <h1 className="text-5xl font-bold tracking-tight">Search Results</h1>

        <Suspense fallback={<p className="mt-4 text-zinc-400">Loading...</p>}>
          <SearchResults />
        </Suspense>
      </div>
    </main>
  );
}
