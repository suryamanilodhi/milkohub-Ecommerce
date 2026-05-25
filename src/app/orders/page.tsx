"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PackageCheck, ShoppingBag, Truck } from "lucide-react";

import { API_URL } from "@/lib/api";

type CustomerOrder = {
  id: number;
  status: string;
  paymentStatus: string;
  paymentMethod: string;
  total: number;
  city: string;
  pincode: string;
  createdAt: string;
  items: Array<{
    id: number;
    quantity: number;
    total: number;
    product: {
      name: string;
      category: string;
      unit: string;
    };
    vendor: {
      farmName: string;
      city: string;
    };
  }>;
};

function readableStatus(value: string) {
  return value.replace(/_/g, " ").toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function statusClass(value: string) {
  if (value === "CONFIRMED" || value === "DELIVERED" || value === "PAID") {
    return "bg-green-500/10 text-green-300";
  }

  if (value === "PENDING" || value === "PACKED" || value === "OUT_FOR_DELIVERY") {
    return "bg-amber-500/10 text-amber-300";
  }

  return "bg-red-500/10 text-red-300";
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [status, setStatus] = useState("Loading your orders...");

  useEffect(() => {
    const token = window.localStorage.getItem("lactora-token");

    if (!token) {
      setStatus("Login to view your order history.");
      return;
    }

    fetch(`${API_URL}/api/orders/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(async (response) => {
        const body = await response.json();

        if (!response.ok) {
          throw new Error(body.message || "Unable to load orders.");
        }

        setOrders(body.orders);
        setStatus("");
      })
      .catch((error) => {
        setStatus(error instanceof Error ? error.message : "Backend is not reachable.");
      });
  }, []);

  return (
    <main className="min-h-screen bg-black px-6 py-20 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="text-green-400">Order Tracking</p>
        <h1 className="mt-3 text-5xl font-bold tracking-tight">My Orders</h1>
        <p className="mt-4 max-w-2xl text-zinc-400">
          Track payment, approval, packing, dispatch, and delivery updates from your Lactora account.
        </p>

        {status ? (
          <section className="mt-10 rounded-lg border border-white/10 bg-zinc-900 p-8">
            <p className="text-zinc-300">{status}</p>
            {status.includes("Login") && (
              <Link
                href="/products"
                className="mt-6 inline-flex rounded-full bg-green-500 px-6 py-3 font-semibold text-black transition hover:bg-green-400"
              >
                Continue Shopping
              </Link>
            )}
          </section>
        ) : orders.length === 0 ? (
          <section className="mt-10 rounded-lg border border-white/10 bg-zinc-900 p-8">
            <ShoppingBag className="text-green-400" size={32} />
            <h2 className="mt-4 text-2xl font-bold">No orders yet</h2>
            <p className="mt-2 text-zinc-400">Fresh dairy orders will appear here after checkout.</p>
          </section>
        ) : (
          <section className="mt-10 grid gap-6">
            {orders.map((order) => (
              <article key={order.id} className="rounded-lg border border-white/10 bg-zinc-900 p-6">
                <div className="flex flex-col justify-between gap-4 lg:flex-row">
                  <div>
                    <h2 className="text-2xl font-bold">Order #{order.id}</h2>
                    <p className="mt-1 text-sm text-zinc-400">
                      {formatDate(order.createdAt)} - {order.city} {order.pincode}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-sm">
                    <span className={`rounded-full px-3 py-1 ${statusClass(order.status)}`}>
                      {readableStatus(order.status)}
                    </span>
                    <span className={`rounded-full px-3 py-1 ${statusClass(order.paymentStatus)}`}>
                      {readableStatus(order.paymentStatus)}
                    </span>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-zinc-300">
                      Rs. {order.total}
                    </span>
                  </div>
                </div>

                <div className="mt-6 grid gap-3 md:grid-cols-2">
                  {order.items.map((item) => (
                    <div key={item.id} className="rounded-lg bg-black p-4">
                      <div className="flex items-start gap-3">
                        {order.status === "OUT_FOR_DELIVERY" ? (
                          <Truck className="mt-1 text-amber-300" size={20} />
                        ) : (
                          <PackageCheck className="mt-1 text-green-400" size={20} />
                        )}
                        <div>
                          <p className="font-semibold">
                            {item.product.name} x {item.quantity}
                          </p>
                          <p className="mt-1 text-sm text-zinc-400">
                            {item.vendor.farmName} - {item.product.unit} - Rs. {item.total}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </section>
        )}
      </div>
    </main>
  );
}
