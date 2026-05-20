import Image from "next/image";

import { notFound } from "next/navigation";

import { products } from "@/data/products";

import AddToCartButton from "@/components/add-to-cart-button";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProductDetailsPage({
  params,
}: Props) {

  const { id } = await params;

  const product = products.find(
    (item) =>
      item.id === Number(id)
  );

  if (!product) {

    notFound();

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

          <p className="text-green-400">
            {product.category}
          </p>

          <h1 className="mt-4 text-5xl font-bold tracking-tight md:text-6xl">

            {product.name}

          </h1>

          <p className="mt-8 text-lg leading-relaxed text-zinc-400">

            Premium farm fresh dairy product
            sourced directly from trusted
            organic farms with high-quality
            nutrition and freshness.

          </p>

          <div className="mt-10 flex items-center gap-6">

            <p className="text-5xl font-bold text-green-400">

              ₹{product.price}

            </p>

            <span className="rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 text-sm text-green-300">

              In Stock

            </span>

          </div>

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

          <div className="mt-12 flex flex-wrap gap-5">

            <AddToCartButton
              id={product.id}
              name={product.name}
              price={product.price}
              image={product.image}
            />

            <button className="rounded-full border border-white/10 px-10 py-4 font-semibold transition hover:bg-white/10">

              Buy Now

            </button>

          </div>

        </div>

      </div>

    </main>

  );
}