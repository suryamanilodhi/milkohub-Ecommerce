"use client";

import { useEffect } from "react";
import { Provider } from "react-redux";

import { hydrateCart } from "@/redux/features/cart-slice";
import { AuthProvider } from "@/lib/auth";
import { store } from "@/redux/store";

function CartPersistence() {
  useEffect(() => {
    const savedCart = window.localStorage.getItem("lactora-cart");

    if (savedCart) {
      store.dispatch(hydrateCart(JSON.parse(savedCart)));
    }

    const unsubscribe = store.subscribe(() => {
      window.localStorage.setItem(
        "lactora-cart",
        JSON.stringify(store.getState().cart.items)
      );
    });

    return unsubscribe;
  }, []);

  return null;
}

export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Provider store={store}>
      <AuthProvider>
        <CartPersistence />
        {children}
      </AuthProvider>
    </Provider>
  );
}
