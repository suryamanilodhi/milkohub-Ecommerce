"use client";

import { useSelector } from "react-redux";

import { RootState } from "@/redux/store";

export default function CheckoutPage() {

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

          <p className="text-green-400">
            Secure Checkout
          </p>

          <h1 className="mt-3 text-5xl font-bold tracking-tight">
            Delivery Details
          </h1>

          {/* Form */}

          <div className="mt-10 grid gap-6">

            <input
              type="text"
              placeholder="Full Name"
              className="rounded-2xl border border-white/10 bg-zinc-900 px-6 py-4 outline-none transition focus:border-green-500"
            />

            <input
              type="text"
              placeholder="Phone Number"
              className="rounded-2xl border border-white/10 bg-zinc-900 px-6 py-4 outline-none transition focus:border-green-500"
            />

            <textarea
              placeholder="Full Address"
              rows={5}
              className="rounded-2xl border border-white/10 bg-zinc-900 px-6 py-4 outline-none transition focus:border-green-500"
            />

            <div className="grid gap-6 md:grid-cols-2">

              <input
                type="text"
                placeholder="City"
                className="rounded-2xl border border-white/10 bg-zinc-900 px-6 py-4 outline-none transition focus:border-green-500"
              />

              <input
                type="text"
                placeholder="Pincode"
                className="rounded-2xl border border-white/10 bg-zinc-900 px-6 py-4 outline-none transition focus:border-green-500"
              />

            </div>

            {/* Payment */}

            <div className="mt-6">

              <h2 className="text-2xl font-bold">
                Payment Method
              </h2>

              <div className="mt-6 flex flex-col gap-4">

                <button className="rounded-2xl border border-green-500 bg-green-500/10 px-6 py-4 text-left text-green-400">

                  Razorpay / UPI

                </button>

                <button className="rounded-2xl border border-white/10 px-6 py-4 text-left text-zinc-300">

                  Cash On Delivery

                </button>

              </div>

            </div>

          </div>

        </div>

        {/* Right Side */}

        <div className="h-fit rounded-3xl border border-white/10 bg-zinc-900 p-8">

          <h2 className="text-3xl font-bold">
            Order Summary
          </h2>

          <div className="mt-8 flex flex-col gap-5">

            {cartItems.map((item) => (

              <div
                key={item.id}
                className="flex items-center justify-between text-zinc-300"
              >

                <div>

                  <p>{item.name}</p>

                  <p className="text-sm text-zinc-500">

                    Qty {item.quantity}

                  </p>

                </div>

                <p>
                  ₹
                  {item.price * item.quantity}
                </p>

              </div>

            ))}

          </div>

          <div className="my-8 border-t border-white/10" />

          <div className="flex flex-col gap-4 text-zinc-300">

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

          <button className="mt-8 w-full rounded-full bg-green-500 py-4 font-semibold text-black transition hover:bg-green-400">

            Place Order

          </button>

        </div>

      </div>

    </main>
  );
}