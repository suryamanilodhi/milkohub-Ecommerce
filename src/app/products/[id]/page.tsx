"use client";

import Image from "next/image";

import { notFound } from "next/navigation";

import { useDispatch } from "react-redux";

import { products } from "@/data/products";

import { addToCart } from "@/redux/features/cart-slice";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProductDetailsPage({
  params,
}: Props) {

  const { id } = await params;

  const dispatch = useDispatch();

  const product = products.find(
    (item) =>
      item.id === Number(id)
  );

  if (!product) {

    return notFound();

  }

  return (

    <main className="min-h-screen bg-black px-6 py-20 text-white">

      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">

        {/* Left Side */}

        <div className="overflow-hidden rounded-[40px] border border-white/10 bg-zinc-900">

          <Image
            src={product.image}
            alt={product.name}
            width={800}
            height={800}
            className="h-full w-full object-cover"
          />

        </div>

        {/* Right Side */}

        <div>

          {/* Category */}

          <p className="text-green-400">
            {product.category}
          </p>

          {/* Title */}

          <h1 className="mt-4 text-5xl font-bold tracking-tight md:text-6xl">

            {product.name}

          </h1>

          {/* Description */}

          <p className="mt-8 text-lg leading-relaxed text-zinc-400">

            Premium farm fresh dairy product
            sourced directly from trusted
            organic farms with high-quality
            nutrition and freshness.

          </p>

          {/* Price */}

          <div className="mt-10 flex items-center gap-6">

            <p className="text-5xl font-bold text-green-400">

              ₹{product.price}

            </p>

            <span className="rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 text-sm text-green-300">

              In Stock

            </span>

          </div>

          {/* Features */}

          <div className="mt-12 grid gap-5">

            <div className="rounded-2xl border border-white/10 bg-zinc-900 p-5">

              🚚 Free delivery within 24 hours

            </div>

            <div className="rounded-2xl border border-white/10 bg-zinc-900 p-5">

              🥛 100% Fresh & Organic

            </div>

            <div className="rounded-2xl border border-white/10 bg-zinc-900 p-5">

              🌿 No Preservatives Added

            </div>

          </div>

          {/* Buttons */}

          <div className="mt-12 flex flex-wrap gap-5">

            <button
              onClick={() =>
                dispatch(
                  addToCart({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: 1,
                  })
                )
              }
              className="rounded-full bg-green-500 px-10 py-4 font-semibold text-black transition hover:bg-green-400"
            >

              Add To Cart

            </button>

            <button className="rounded-full border border-white/10 px-10 py-4 font-semibold transition hover:bg-white/10">

              Buy Now

            </button>

          </div>

          {/* Nutrition */}

          <div className="mt-16">

            <h2 className="text-3xl font-bold">
              Nutrition Information
            </h2>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">

              <div className="rounded-2xl border border-white/10 bg-zinc-900 p-5">

                Protein: 12g

              </div>

              <div className="rounded-2xl border border-white/10 bg-zinc-900 p-5">

                Calcium: 40%

              </div>

              <div className="rounded-2xl border border-white/10 bg-zinc-900 p-5">

                Fat: 8g

              </div>

              <div className="rounded-2xl border border-white/10 bg-zinc-900 p-5">

                Vitamins: A, D, B12

              </div>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}