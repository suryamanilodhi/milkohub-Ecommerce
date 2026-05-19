"use client";

import { useState } from "react";

import ProductCard from "@/components/product-card";

import { products } from "@/data/products";

export default function ProductsPage() {

  const [search, setSearch] = useState("");

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const categories = [
    "All",
    "Milk",
    "Ghee",
    "Paneer",
    "Curd",
  ];

  const filteredProducts = products.filter(
    (product) => {

      const matchSearch =
        product.name
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchCategory =
        selectedCategory === "All"
          ? true
          : product.category === selectedCategory;

      return matchSearch && matchCategory;
    }
  );

  return (

    <main className="min-h-screen bg-black px-6 py-20 text-white">

      <div className="mx-auto max-w-7xl">

        {/* Heading */}

        <div className="mb-14">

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

          {filteredProducts.map((product) => (

            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
              image={product.image}
            />

          ))}

        </div>

      </div>

    </main>
  );
}