"use client";

import { useSearchParams } from "next/navigation";

import Link from "next/link";

import { products } from "@/data/products";

import Image from "next/image";

export default function SearchPage() {

  const searchParams = useSearchParams();

  const query =
    searchParams.get("q") || "";

  const filteredProducts =
    products.filter((product) =>
      product.name
        .toLowerCase()
        .includes(query.toLowerCase())
    );

  return (

    <main className="min-h-screen bg-black px-6 py-20 text-white">

      <div className="mx-auto max-w-7xl">

        <h1 className="text-5xl font-bold tracking-tight">

          Search Results

        </h1>

        <p className="mt-4 text-zinc-400">

          Showing results for:
          {" "}
          <span className="text-green-400">
            {query}
          </span>

        </p>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {filteredProducts.map((product) => (

            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 transition hover:-translate-y-2"
            >

              <Image
                src={product.image}
                alt={product.name}
                width={500}
                height={500}
                className="h-72 w-full object-cover"
              />

              <div className="p-6">

                <h2 className="text-2xl font-bold">

                  {product.name}

                </h2>

                <p className="mt-4 text-green-400">

                  ₹{product.price}

                </p>

              </div>

            </Link>

          ))}

        </div>

      </div>

    </main>
  );
}