"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  Bell,
  CheckCircle2,
  IndianRupee,
  PackageCheck,
  PackagePlus,
  PauseCircle,
  ShoppingBag,
  Store,
  Truck,
  Users,
  XCircle,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

type AdminOrder = {
  id: number;
  customerName: string;
  phone: string;
  city: string;
  pincode: string;
  total: number;
  status: string;
  paymentMethod: string;
  paymentStatus: string;
  createdAt: string;
  customer: {
    name: string;
    email: string;
  };
  items: Array<{
    id: number;
    quantity: number;
    total: number;
    product: {
      name: string;
      category: string;
    };
    vendor: {
      farmName: string;
      user: {
        name: string;
        email: string;
      };
    };
  }>;
};

type DashboardData = {
  metrics: {
    users: number;
    customers: number;
    vendors: number;
    products: number;
    orders: number;
    totalRevenue: number;
    paidRevenue: number;
  };
  orders: AdminOrder[];
  users: Array<{ id: number; name: string; email: string; role: string; createdAt: string }>;
  vendors: Array<{
    id: number;
    farmName: string;
    city: string;
    phone: string;
    verified: boolean;
    products: unknown[];
    user: { name: string; email: string };
  }>;
  products: Array<{
    id: number;
    name: string;
    category: string;
    price: number;
    stock: number;
    status: string;
    vendor: { farmName: string; user?: { email: string } };
  }>;
  notifications: Array<{ id: number; title: string; message: string; createdAt: string }>;
};

const orderStatuses = [
  "PENDING",
  "CONFIRMED",
  "PACKED",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "CANCELLED",
];

function readableStatus(value: string) {
  return value.replace(/_/g, " ").toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function statusClass(value: string) {
  if (value === "ACTIVE" || value === "CONFIRMED" || value === "DELIVERED") {
    return "bg-green-500/10 text-green-300";
  }

  if (value === "DRAFT" || value === "PENDING" || value === "PACKED" || value === "OUT_FOR_DELIVERY") {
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

export default function AdminPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [status, setStatus] = useState("Loading admin dashboard...");
  const [productStatus, setProductStatus] = useState("");
  const [actionStatus, setActionStatus] = useState("");

  const loadDashboard = () => {
    const token = window.localStorage.getItem("lactora-token");

    if (!token) {
      setStatus("Login as an admin to view marketplace details.");
      return;
    }

    fetch(`${API_URL}/api/admin/dashboard`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(async (response) => {
        const body = await response.json();

        if (!response.ok) {
          throw new Error(body.message || "Unable to load admin dashboard.");
        }

        setData(body);
        setStatus("");
      })
      .catch((error) => {
        setStatus(error instanceof Error ? error.message : "Backend is not reachable.");
      });
  };

  useEffect(() => {
    const timeout = window.setTimeout(loadDashboard, 0);

    return () => {
      window.clearTimeout(timeout);
    };
  }, []);

  const handleCreateProduct = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setProductStatus("");

    const token = window.localStorage.getItem("lactora-token");

    if (!token) {
      setProductStatus("Login as an admin before adding a product.");
      return;
    }

    const form = new FormData(event.currentTarget);
    const payload = {
      vendorId: Number(form.get("vendorId") || 0),
      name: String(form.get("name") || ""),
      category: String(form.get("category") || ""),
      price: Number(form.get("price") || 0),
      unit: String(form.get("unit") || ""),
      stock: Number(form.get("stock") || 0),
      image: String(form.get("image") || "/products/milk.svg"),
      description: String(form.get("description") || ""),
    };

    try {
      const response = await fetch(`${API_URL}/api/products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const body = await response.json();

      if (!response.ok) {
        setProductStatus(body.message || "Unable to add product.");
        return;
      }

      event.currentTarget.reset();
      setProductStatus(`${body.product.name} added successfully.`);
      loadDashboard();
    } catch {
      setProductStatus("Backend is not reachable. Start the backend server first.");
    }
  };

  const updateProductStatus = async (productId: number, nextStatus: "ACTIVE" | "PAUSED") => {
    const token = window.localStorage.getItem("lactora-token");

    if (!token) {
      setActionStatus("Login as an admin before moderating products.");
      return;
    }

    setActionStatus("Updating product status...");

    try {
      const response = await fetch(`${API_URL}/api/admin/products/${productId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: nextStatus }),
      });
      const body = await response.json();

      if (!response.ok) {
        setActionStatus(body.message || "Unable to update product.");
        return;
      }

      setActionStatus(body.message || "Product status updated.");
      loadDashboard();
    } catch {
      setActionStatus("Backend is not reachable. Start the backend server first.");
    }
  };

  const updateOrderStatus = async (orderId: number, nextStatus: string) => {
    const token = window.localStorage.getItem("lactora-token");

    if (!token) {
      setActionStatus("Login as an admin before updating orders.");
      return;
    }

    setActionStatus("Updating order status...");

    try {
      const response = await fetch(`${API_URL}/api/admin/orders/${orderId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: nextStatus }),
      });
      const body = await response.json();

      if (!response.ok) {
        setActionStatus(body.message || "Unable to update order.");
        return;
      }

      setActionStatus(body.message || "Order status updated.");
      loadDashboard();
    } catch {
      setActionStatus("Backend is not reachable. Start the backend server first.");
    }
  };

  const cards = useMemo(() => {
    if (!data) return [];

    return [
      { label: "Revenue", value: `Rs. ${data.metrics.totalRevenue}`, icon: IndianRupee },
      { label: "Orders", value: data.metrics.orders, icon: ShoppingBag },
      { label: "Vendors", value: data.metrics.vendors, icon: Store },
      { label: "Products", value: data.metrics.products, icon: PackageCheck },
      { label: "Users", value: data.metrics.users, icon: Users },
      { label: "Alerts", value: data.notifications.length, icon: Bell },
    ];
  }, [data]);

  return (
    <main className="min-h-screen bg-black px-6 py-20 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="text-green-400">Admin Control</p>
        <h1 className="mt-3 text-5xl font-bold tracking-tight">
          Marketplace Dashboard
        </h1>
        <p className="mt-4 max-w-3xl text-zinc-400">
          Monitor vendors, products, revenue, notifications, and recent orders
          from one admin workspace.
        </p>

        {status && <p className="mt-8 rounded-lg border border-white/10 bg-zinc-900 p-5 text-zinc-300">{status}</p>}

        {data && (
          <>
            <div className="mt-10 grid gap-5 md:grid-cols-3 xl:grid-cols-6">
              {cards.map((card) => (
                <article key={card.label} className="rounded-lg border border-white/10 bg-zinc-900 p-5">
                  <card.icon className="text-green-400" size={24} />
                  <p className="mt-4 text-sm text-zinc-400">{card.label}</p>
                  <h2 className="mt-2 text-2xl font-bold">{card.value}</h2>
                </article>
              ))}
            </div>

            <section className="mt-12 rounded-lg border border-white/10 bg-zinc-900">
              <div className="border-b border-white/10 p-6">
                <div className="flex items-center gap-3">
                  <Bell className="text-green-400" size={24} />
                  <h2 className="text-2xl font-bold">Marketplace Activity</h2>
                </div>
              </div>
              <div className="divide-y divide-white/10">
                {data.notifications.length === 0 ? (
                  <p className="p-6 text-zinc-400">No admin activity yet.</p>
                ) : (
                  data.notifications.map((notification) => (
                    <article key={notification.id} className="grid gap-2 p-5 sm:grid-cols-[1fr_auto]">
                      <div>
                        <p className="font-semibold">{notification.title}</p>
                        <p className="mt-1 text-sm text-zinc-400">{notification.message}</p>
                      </div>
                      <time className="text-sm text-zinc-500">
                        {formatDate(notification.createdAt)}
                      </time>
                    </article>
                  ))
                )}
              </div>
            </section>

            <section className="mt-12 rounded-lg border border-white/10 bg-zinc-900">
              <div className="border-b border-white/10 p-6">
                <div className="flex items-center gap-3">
                  <PackagePlus className="text-green-400" size={24} />
                  <h2 className="text-2xl font-bold">Add Product For Vendor</h2>
                </div>
              </div>

              <form onSubmit={handleCreateProduct} className="grid gap-4 p-6 lg:grid-cols-3">
                <select required name="vendorId" className="rounded-lg border border-white/10 bg-black px-4 py-3 outline-none">
                  <option value="">Select vendor</option>
                  {data.vendors.map((vendor) => (
                    <option key={vendor.id} value={vendor.id}>
                      {vendor.farmName}
                    </option>
                  ))}
                </select>
                <input required name="name" placeholder="Product name" className="rounded-lg border border-white/10 bg-black px-4 py-3 outline-none" />
                <select required name="category" className="rounded-lg border border-white/10 bg-black px-4 py-3 outline-none">
                  <option value="">Category</option>
                  <option value="Milk">Milk</option>
                  <option value="Ghee">Ghee</option>
                  <option value="Paneer">Paneer</option>
                  <option value="Curd">Curd</option>
                  <option value="Butter">Butter</option>
                </select>
                <input required name="price" type="number" placeholder="Price" className="rounded-lg border border-white/10 bg-black px-4 py-3 outline-none" />
                <input required name="stock" type="number" placeholder="Stock" className="rounded-lg border border-white/10 bg-black px-4 py-3 outline-none" />
                <input required name="unit" placeholder="Unit, e.g. 1 litre" className="rounded-lg border border-white/10 bg-black px-4 py-3 outline-none" />
                <input name="image" placeholder="Image path, e.g. /products/milk.svg" className="rounded-lg border border-white/10 bg-black px-4 py-3 outline-none lg:col-span-2" />
                <textarea required name="description" rows={3} placeholder="Product description" className="rounded-lg border border-white/10 bg-black px-4 py-3 outline-none lg:col-span-3" />
                <button className="rounded-full bg-green-500 py-3 font-semibold text-black transition hover:bg-green-400">
                  Add Product
                </button>
                {productStatus && <p className="text-sm text-zinc-300 lg:col-span-2">{productStatus}</p>}
              </form>
            </section>

            {actionStatus && (
              <p className="mt-8 rounded-lg border border-white/10 bg-zinc-900 p-5 text-zinc-300">
                {actionStatus}
              </p>
            )}

            <section className="mt-12 rounded-lg border border-white/10 bg-zinc-900">
              <div className="border-b border-white/10 p-6">
                <h2 className="text-2xl font-bold">Recent Orders</h2>
              </div>
              <div className="divide-y divide-white/10">
                {data.orders.map((order) => (
                  <article key={order.id} className="p-6">
                    <div className="flex flex-col justify-between gap-4 lg:flex-row">
                      <div>
                        <h3 className="text-xl font-semibold">Order #{order.id} - Rs. {order.total}</h3>
                        <p className="mt-1 text-sm text-zinc-400">
                          {order.customerName} - {order.customer.email} - {order.phone}
                        </p>
                        <p className="mt-1 text-sm text-zinc-400">
                          {order.city} - {order.pincode} - {formatDate(order.createdAt)}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-sm">
                        <span className={`rounded-full px-3 py-1 ${statusClass(order.status)}`}>
                          {readableStatus(order.status)}
                        </span>
                        <span className="rounded-full bg-white/10 px-3 py-1 text-zinc-300">{order.paymentMethod}</span>
                        <span className="rounded-full bg-white/10 px-3 py-1 text-zinc-300">{order.paymentStatus}</span>
                        <select
                          value={order.status}
                          onChange={(event) => updateOrderStatus(order.id, event.target.value)}
                          className="rounded-full border border-white/10 bg-black px-3 py-1 text-zinc-200 outline-none"
                        >
                          {orderStatuses.map((orderStatus) => (
                            <option key={orderStatus} value={orderStatus}>
                              {readableStatus(orderStatus)}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => updateOrderStatus(order.id, "CONFIRMED")}
                        className="inline-flex items-center gap-2 rounded-full bg-green-500 px-4 py-2 text-sm font-semibold text-black transition hover:bg-green-400"
                      >
                        <CheckCircle2 size={16} />
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => updateOrderStatus(order.id, "CANCELLED")}
                        className="inline-flex items-center gap-2 rounded-full border border-red-500/40 px-4 py-2 text-sm font-semibold text-red-200 transition hover:bg-red-500/10"
                      >
                        <XCircle size={16} />
                        Reject
                      </button>
                      <button
                        type="button"
                        onClick={() => updateOrderStatus(order.id, "OUT_FOR_DELIVERY")}
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-zinc-200 transition hover:bg-white/10"
                      >
                        <Truck size={16} />
                        Dispatch
                      </button>
                    </div>
                    <div className="mt-5 grid gap-3 md:grid-cols-2">
                      {order.items.map((item) => (
                        <div key={item.id} className="rounded-lg bg-black p-4">
                          <p className="font-medium">{item.product.name} x {item.quantity}</p>
                          <p className="mt-1 text-sm text-zinc-400">
                            {item.vendor.farmName} - {item.vendor.user.email} - Rs. {item.total}
                          </p>
                        </div>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="mt-8 grid gap-8 lg:grid-cols-2">
              <div className="rounded-lg border border-white/10 bg-zinc-900">
                <div className="border-b border-white/10 p-6">
                  <h2 className="text-2xl font-bold">Vendors</h2>
                </div>
                <div className="divide-y divide-white/10">
                  {data.vendors.map((vendor) => (
                    <div key={vendor.id} className="grid gap-2 p-5 sm:grid-cols-[1fr_auto]">
                      <div>
                        <p className="font-semibold">{vendor.farmName}</p>
                        <p className="text-sm text-zinc-400">{vendor.user.email} - {vendor.city} - {vendor.phone}</p>
                      </div>
                      <p className="text-sm text-zinc-300">{vendor.products.length} products</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-white/10 bg-zinc-900">
                <div className="border-b border-white/10 p-6">
                  <h2 className="text-2xl font-bold">Product Moderation</h2>
                </div>
                <div className="divide-y divide-white/10">
                  {data.products.map((product) => (
                    <div key={product.id} className="grid gap-4 p-5 sm:grid-cols-[1fr_auto]">
                      <div>
                        <p className="font-semibold">{product.name}</p>
                        <p className="text-sm text-zinc-400">
                          {product.vendor.farmName} - {product.category} - Rs. {product.price} - Stock {product.stock}
                        </p>
                        <span className={`mt-3 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusClass(product.status)}`}>
                          {readableStatus(product.status)}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                        <button
                          type="button"
                          onClick={() => updateProductStatus(product.id, "ACTIVE")}
                          className="inline-flex items-center gap-2 rounded-full bg-green-500 px-4 py-2 text-sm font-semibold text-black transition hover:bg-green-400"
                        >
                          <CheckCircle2 size={16} />
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => updateProductStatus(product.id, "PAUSED")}
                          className="inline-flex items-center gap-2 rounded-full border border-red-500/40 px-4 py-2 text-sm font-semibold text-red-200 transition hover:bg-red-500/10"
                        >
                          <PauseCircle size={16} />
                          Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
