"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBasket } from "lucide-react";
import { useDispatch } from "react-redux";

import { addToCart } from "@/redux/features/cart-slice";

type ProductCardProps = {
  id: number;
  vendorId: number;
  vendorName: string;
  name: string;
  price: number;
  image: string;
  unit?: string;
};

export default function ProductCard({
  id,
  vendorId,
  vendorName,
  name,
  price,
  image,
  unit,
}: ProductCardProps) {
  const dispatch = useDispatch();

  return (
    <Link href={`/products/${id}`} className="block">
      <motion.article
        whileHover={{ y: -8 }}
        transition={{ duration: 0.25 }}
        className="group overflow-hidden rounded-lg border border-white/10 bg-zinc-900"
      >
        <div className="relative h-72 overflow-hidden bg-zinc-950">
          <Image
            src={image}
            alt=""
            fill
            aria-hidden="true"
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            unoptimized={image.startsWith("data:")}
            className="scale-110 object-cover opacity-45 blur-xl"
          />
          <Image
            src={image}
            alt={name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            unoptimized={image.startsWith("data:")}
            className="object-contain transition duration-500"
          />
        </div>

        <div className="p-6">
          <h2 className="text-2xl font-bold tracking-tight text-white">
            {name}
          </h2>

          <p className="mt-2 text-zinc-400">
            {unit ? `Fresh dairy pack - ${unit}` : "Fresh organic dairy pack"}
          </p>
          <p className="mt-2 text-sm text-zinc-500">Sold by {vendorName}</p>

          <div className="mt-6 flex items-center justify-between gap-4">
            <p className="text-xl font-semibold text-green-400">Rs. {price}</p>

            <button
              type="button"
              aria-label={`Add ${name} to cart`}
              onClick={(event) => {
                event.preventDefault();
                dispatch(addToCart({ id, vendorId, vendorName, name, price, image }));
              }}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-green-500 text-black transition hover:bg-green-400"
            >
              <ShoppingBasket size={20} />
            </button>
          </div>
        </div>
      </motion.article>
    </Link>
  );
}
