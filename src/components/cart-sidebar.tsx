"use client";

import { X } from "lucide-react";

import { useSelector, useDispatch } from "react-redux";

import { RootState } from "@/redux/store";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "@/redux/features/cart-slice";

type Props = {
  open: boolean;
  setOpen: (value: boolean) => void;
};

export default function CartSidebar({
  open,
  setOpen,
}: Props) {

  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state: RootState) => state.cart.items
  );

const subtotal = cartItems.reduce(
  (total, item) =>
    total + item.price * item.quantity,
  0
);

  return (
    <div
      className={`fixed right-0 top-0 z-[100] h-screen w-full max-w-md border-l border-white/10 bg-black/95 backdrop-blur-2xl transition-transform duration-300 ${
        open ? "translate-x-0" : "translate-x-full"
      }`}
    >

      <div className="flex items-center justify-between border-b border-white/10 p-6">

        <h2 className="text-2xl font-bold">
          Shopping Cart
        </h2>

        <button onClick={() => setOpen(false)}>

          <X />

        </button>

      </div>

      <div className="flex h-[calc(100%-180px)] flex-col gap-6 overflow-y-auto p-6">

        {cartItems.length === 0 ? (

          <p className="text-zinc-400">
            Your cart is empty
          </p>

        ) : (

          cartItems.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 rounded-3xl border border-white/10 bg-zinc-900 p-4"
            >

              <img
                src={item.image}
                alt={item.name}
                className="h-24 w-24 rounded-2xl object-cover"
              />

              <div className="flex flex-1 flex-col justify-between">

                <div>

                  <h3 className="text-lg font-semibold">
                    {item.name}
                  </h3>

                <div className="mt-3 flex items-center gap-3">

  <button
    onClick={() =>
      dispatch(decreaseQuantity(item.id))
    }
    className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-800"
  >
    -
  </button>

  <p>
    {item.quantity}
  </p>

  <button
    onClick={() =>
      dispatch(increaseQuantity(item.id))
    }
    className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-800"
  >
    +
  </button>

</div>

<p className="mt-3 text-green-400">
  ₹{item.price * item.quantity}
</p>
                </div>

                <button
                  onClick={() =>
                    dispatch(removeFromCart(item.id))
                  }
                  className="w-fit text-sm text-red-400"
                >
                  Remove
                </button>

              </div>

            </div>
          ))

        )}

      </div>

      <div className="border-t border-white/10 p-6">

        <div className="mb-6 flex items-center justify-between">

          <p className="text-zinc-400">
            Subtotal
          </p>

          <h3 className="text-2xl font-bold text-green-400">
            ₹{subtotal}
          </h3>

        </div>

        <button className="w-full rounded-full bg-green-500 py-4 font-semibold text-black transition hover:bg-green-400">
          Checkout
        </button>

      </div>

    </div>
  );
}