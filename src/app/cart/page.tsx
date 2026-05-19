"use client";

import { useSelector } from "react-redux";
import Link from "next/link";
import { RootState } from "@/redux/store";

export default function CartPage() {

  const cartItems = useSelector(
    (state: RootState) => state.cart.items
  );

  const subtotal = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  const deliveryFee = 40;

  const gst = subtotal * 0.18;

  const total =
    subtotal + deliveryFee + gst;

  return (

    <main className="min-h-screen bg-black px-6 py-20 text-white">

      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_400px]">

        {/* Left Side */}

        <div>

          <h1 className="text-5xl font-bold tracking-tight">
            Your Cart
          </h1>

          <div className="mt-10 flex flex-col gap-6">

            {cartItems.map((item) => (

              <div
                key={item.id}
                className="flex items-center justify-between rounded-3xl border border-white/10 bg-zinc-900 p-6"
              >

                <div>

                  <h2 className="text-2xl font-semibold">
                    {item.name}
                  </h2>

                  <p className="mt-2 text-zinc-400">
                    Quantity: {item.quantity}
                  </p>

                </div>

                <p className="text-xl font-bold text-green-400">

                  ₹
                  {item.price * item.quantity}

                </p>

              </div>

            ))}

          </div>

        </div>

        {/* Right Side */}

        <div className="h-fit rounded-3xl border border-white/10 bg-zinc-900 p-8">

          <h2 className="text-3xl font-bold">
            Order Summary
          </h2>

          <div className="mt-8 flex flex-col gap-5 text-zinc-300">

            <div className="flex items-center justify-between">

              <span>Subtotal</span>

              <span>₹{subtotal}</span>

            </div>

            <div className="flex items-center justify-between">

              <span>GST</span>

              <span>
                ₹{gst.toFixed(0)}
              </span>

            </div>

            <div className="flex items-center justify-between">

              <span>Delivery</span>

              <span>₹{deliveryFee}</span>

            </div>

          </div>

          <div className="my-8 border-t border-white/10" />

          <div className="flex items-center justify-between text-2xl font-bold">

            <span>Total</span>

            <span className="text-green-400">

              ₹{total.toFixed(0)}

            </span>

          </div>

         <Link
  href="/checkout"
  className="mt-8 block w-full rounded-full bg-green-500 py-4 text-center font-semibold text-black transition hover:bg-green-400"
>

  Proceed To Checkout

</Link>

        </div>

      </div>

    </main>
  );
}