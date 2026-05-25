"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";

import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from "@/redux/features/cart-slice";
import { RootState } from "@/redux/store";

type Props = {
  open: boolean;
  setOpen: (value: boolean) => void;
};

export default function CartSidebar({ open, setOpen }: Props) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <aside
      className={`fixed right-0 top-0 z-[100] h-screen w-full max-w-md border-l border-white/10 bg-black/95 text-white backdrop-blur-2xl transition-transform duration-300 ${
        open ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="flex items-center justify-between border-b border-white/10 p-6">
        <h2 className="text-2xl font-bold">Shopping Cart</h2>
        <button
          type="button"
          aria-label="Close cart"
          onClick={() => setOpen(false)}
          className="text-zinc-300 transition hover:text-white"
        >
          <X />
        </button>
      </div>

      <div className="flex h-[calc(100%-180px)] flex-col gap-6 overflow-y-auto p-6">
        {cartItems.length === 0 ? (
          <p className="text-zinc-400">Your cart is empty</p>
        ) : (
          cartItems.map((item) => (
            <article
              key={item.id}
              className="flex gap-4 rounded-lg border border-white/10 bg-zinc-900 p-4"
            >
              <Image
                src={item.image}
                alt={item.name}
                width={96}
                height={96}
                unoptimized={item.image.startsWith("data:")}
                className="h-24 w-24 rounded-lg bg-white object-contain p-1"
              />

              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <p className="mt-1 text-sm text-zinc-500">
                    {item.vendorName}
                  </p>

                  <div className="mt-3 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => dispatch(decreaseQuantity(item.id))}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-800"
                    >
                      <Minus size={14} />
                    </button>

                    <p>{item.quantity}</p>

                    <button
                      type="button"
                      onClick={() => dispatch(increaseQuantity(item.id))}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-800"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <p className="mt-3 text-green-400">
                    Rs. {item.price * item.quantity}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="w-fit text-sm text-red-400"
                >
                  Remove
                </button>
              </div>
            </article>
          ))
        )}
      </div>

      <div className="border-t border-white/10 p-6">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-zinc-400">Subtotal</p>
          <h3 className="text-2xl font-bold text-green-400">Rs. {subtotal}</h3>
        </div>

        <Link
          href="/checkout"
          onClick={() => setOpen(false)}
          className="block w-full rounded-full bg-green-500 py-4 text-center font-semibold text-black transition hover:bg-green-400"
        >
          Checkout
        </Link>
      </div>
    </aside>
  );
}
