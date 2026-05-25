"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";

import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from "@/redux/features/cart-slice";
import { RootState } from "@/redux/store";

export default function CartPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const deliveryFee = subtotal > 499 || subtotal === 0 ? 0 : 40;
  const gst = subtotal * 0.05;
  const total = subtotal + deliveryFee + gst;

  return (
    <main className="min-h-screen bg-black px-6 py-20 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_400px]">
        <section>
          <p className="text-green-400">Review Order</p>
          <h1 className="mt-3 text-5xl font-bold tracking-tight">Your Cart</h1>

          <div className="mt-10 flex flex-col gap-6">
            {cartItems.length === 0 ? (
              <div className="rounded-lg border border-white/10 bg-zinc-900 p-8">
                <h2 className="text-2xl font-semibold">Your cart is empty</h2>
                <p className="mt-3 text-zinc-400">
                  Add fresh dairy products before checkout.
                </p>
                <Link
                  href="/products"
                  className="mt-6 inline-flex rounded-full bg-green-500 px-6 py-3 font-semibold text-black transition hover:bg-green-400"
                >
                  Browse Products
                </Link>
              </div>
            ) : (
              cartItems.map((item) => (
                <article
                  key={item.id}
                  className="grid gap-5 rounded-lg border border-white/10 bg-zinc-900 p-5 sm:grid-cols-[120px_1fr_auto]"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={160}
                    height={160}
                    unoptimized={item.image.startsWith("data:")}
                    className="h-28 w-28 rounded-lg bg-white object-contain p-1"
                  />

                  <div>
                    <h2 className="text-2xl font-semibold">{item.name}</h2>
                    <p className="mt-1 text-sm text-zinc-500">
                      Sold by {item.vendorName}
                    </p>
                    <p className="mt-2 text-zinc-400">Rs. {item.price} each</p>

                    <div className="mt-4 flex items-center gap-3">
                      <button
                        type="button"
                        aria-label={`Decrease ${item.name} quantity`}
                        onClick={() => dispatch(decreaseQuantity(item.id))}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-zinc-800 transition hover:bg-zinc-700"
                      >
                        <Minus size={16} />
                      </button>

                      <span className="min-w-8 text-center font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        aria-label={`Increase ${item.name} quantity`}
                        onClick={() => dispatch(increaseQuantity(item.id))}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-zinc-800 transition hover:bg-zinc-700"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end">
                    <p className="text-xl font-bold text-green-400">
                      Rs. {item.price * item.quantity}
                    </p>

                    <button
                      type="button"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => dispatch(removeFromCart(item.id))}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full text-red-400 transition hover:bg-red-500/10"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>

        <aside className="h-fit rounded-lg border border-white/10 bg-zinc-900 p-8">
          <h2 className="text-3xl font-bold">Order Summary</h2>

          <div className="mt-8 flex flex-col gap-5 text-zinc-300">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span>Rs. {subtotal}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>GST 5%</span>
              <span>Rs. {gst.toFixed(0)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Delivery</span>
              <span>{deliveryFee === 0 ? "Free" : `Rs. ${deliveryFee}`}</span>
            </div>
          </div>

          <div className="my-8 border-t border-white/10" />

          <div className="flex items-center justify-between text-2xl font-bold">
            <span>Total</span>
            <span className="text-green-400">Rs. {total.toFixed(0)}</span>
          </div>

          <Link
            href="/checkout"
            aria-disabled={cartItems.length === 0}
            className={`mt-8 block w-full rounded-full py-4 text-center font-semibold transition ${
              cartItems.length === 0
                ? "pointer-events-none bg-zinc-700 text-zinc-400"
                : "bg-green-500 text-black hover:bg-green-400"
            }`}
          >
            Proceed To Checkout
          </Link>
        </aside>
      </div>
    </main>
  );
}
