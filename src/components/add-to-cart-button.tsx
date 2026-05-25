"use client";

import { useDispatch } from "react-redux";

import { addToCart } from "@/redux/features/cart-slice";

type Props = {
  id: number;
  vendorId: number;
  vendorName: string;
  name: string;
  price: number;
  image: string;
};

export default function AddToCartButton({
  id,
  vendorId,
  vendorName,
  name,
  price,
  image,
}: Props) {

  const dispatch = useDispatch();

  return (

    <button
      onClick={() =>
        dispatch(
          addToCart({
            id,
            vendorId,
            vendorName,
            name,
            price,
            image,
          })
        )
      }
      className="rounded-full bg-green-500 px-10 py-4 font-semibold text-black transition hover:bg-green-400"
    >

      Add To Cart

    </button>

  );
}
