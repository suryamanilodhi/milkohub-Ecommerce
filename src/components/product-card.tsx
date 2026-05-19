"use client";

import Link from "next/link";

import { motion } from "framer-motion";

import { useDispatch } from "react-redux";

import { addToCart } from "@/redux/features/cart-slice";

type ProductCardProps = {
  id: number;
  name: string;
  price: number;
 image: string;
};

export default function ProductCard({
  id,
  name,
  price,
  image,
}: ProductCardProps) {

  const dispatch = useDispatch();

  return (

    <Link href={`/products/${id}`}>

      <motion.div
        whileHover={{ y: -10 }}
        transition={{ duration: 0.3 }}
        className="group overflow-hidden rounded-3xl border border-white/10 bg-zinc-900"
      >

        <div className="overflow-hidden">

          <img
            src={image}
            alt={name}
            className="h-72 w-full object-cover transition duration-500 group-hover:scale-110"
          />

        </div>

        <div className="p-6">

          <h2 className="text-2xl font-bold tracking-tight text-white">
            {name}
          </h2>

          <p className="mt-2 text-zinc-400">
            Fresh organic dairy product
          </p>

          <div className="mt-6 flex items-center justify-between">

            <p className="text-xl font-semibold text-green-400">
              ₹{price}
            </p>

            <button
              onClick={(e) => {

                e.preventDefault();

                dispatch(
                  addToCart({
                    id,
                    name,
                    price,
                    image,
                  })
                );
              }}
              className="rounded-full bg-green-500 px-5 py-2 font-medium text-black transition hover:bg-green-400"
            >
              Add
            </button>

          </div>

        </div>

      </motion.div>

    </Link>
  );
}