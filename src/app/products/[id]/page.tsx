"use client";

import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ShieldCheck, Truck } from "lucide-react";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import AddToCartButton from "@/components/add-to-cart-button";
import { ApiProduct, fetchProduct } from "@/lib/api";

export default function ProductDetailsPage() {
  const params = useParams<{ id: string }>();
  const [product, setProduct] = useState<ApiProduct | null>(null);
  const [status, setStatus] = useState("Loading product...");

  useEffect(() => {
    fetchProduct(params.id)
      .then((data) => {
        setProduct(data.product);
        setStatus("");
      })
      .catch(() => {
        setProduct(null);
        setStatus("Product not found or backend is not reachable.");
      });
  }, [params.id]);

  const highlights = [
    { icon: Truck, text: "Delivery within 24 hours" },
    { icon: ShieldCheck, text: "Quality checked before dispatch" },
    { icon: CheckCircle2, text: "No preservatives added" },
  ];

  if (status || !product) {
    return (
      <main className="min-h-screen bg-black px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl rounded-lg border border-white/10 bg-zinc-900 p-8">
          <p className="text-zinc-300">{status}</p>
          <Link href="/products" className="mt-6 inline-flex rounded-full bg-green-500 px-6 py-3 font-semibold text-black">
            Back To Products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black px-6 py-20 text-white">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
        <div className="relative min-h-[420px] overflow-hidden rounded-lg border border-white/10 bg-zinc-950">
          <Image
            src={product.image}
            alt=""
            fill
            aria-hidden="true"
            sizes="(min-width: 1024px) 50vw, 100vw"
            unoptimized={product.image.startsWith("data:")}
            className="scale-110 object-cover opacity-45 blur-xl"
          />
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority
            unoptimized={product.image.startsWith("data:")}
            className="object-contain"
          />
        </div>

        <section>
          <p className="text-green-400">{product.category}</p>

          <h1 className="mt-4 text-5xl font-bold tracking-tight md:text-6xl">
            {product.name}
          </h1>

          <p className="mt-5 text-zinc-400">{product.unit}</p>
          <div className="mt-5 rounded-lg border border-white/10 bg-zinc-900 p-5">
            <p className="text-sm text-zinc-500">Sold by</p>
            <h2 className="mt-1 text-2xl font-semibold">
              {product.vendor.farmName}
            </h2>
            <p className="mt-2 text-zinc-400">
              {product.vendor.city} {product.vendor.verified ? "- Verified dairy vendor" : "- New vendor"}
            </p>
          </div>

          <p className="mt-8 text-lg leading-relaxed text-zinc-400">
            {product.description}
          </p>

          <p className="mt-4 text-zinc-400">Stock available: {product.stock}</p>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <p className="text-5xl font-bold text-green-400">
              Rs. {product.price}
            </p>
            <span className="rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 text-sm text-green-300">
              {product.category}
            </span>
          </div>

          <div className="mt-12 grid gap-4">
            {highlights.map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-3 rounded-lg border border-white/10 bg-zinc-900 p-5"
              >
                <item.icon className="text-green-400" size={22} />
                <span>{item.text}</span>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-5">
            <AddToCartButton
              id={product.id}
              vendorId={product.vendorId}
              vendorName={product.vendor.farmName}
              name={product.name}
              price={product.price}
              image={product.image}
            />

            <Link
              href="/checkout"
              className="rounded-full border border-white/10 px-10 py-4 font-semibold transition hover:bg-white/10"
            >
              Buy Now
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
