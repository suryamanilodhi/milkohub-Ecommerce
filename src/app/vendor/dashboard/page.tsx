"use client";

import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from "react";
import { ImagePlus, PackagePlus, ShoppingBag, Wallet } from "lucide-react";
import Image from "next/image";

import { API_URL, ApiProduct, ApiVendor } from "@/lib/api";

const MAX_PRODUCT_IMAGE_SIZE = 25 * 1024 * 1024;
const RECOMMENDED_PRODUCT_IMAGE_WIDTH = 1200;
const RECOMMENDED_PRODUCT_IMAGE_HEIGHT = 900;

type VendorDashboard = {
  vendor: ApiVendor & {
    products: ApiProduct[];
  };
  metrics: {
    products: number;
    orders: number;
    revenue: number;
  };
  orderItems: Array<{
    id: number;
    quantity: number;
    total: number;
    product: ApiProduct;
    order: {
      id: number;
      status: string;
      paymentStatus: string;
      customerName: string;
      city: string;
      createdAt: string;
    };
  }>;
};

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

export default function VendorDashboardPage() {
  const [status, setStatus] = useState("");
  const [data, setData] = useState<VendorDashboard | null>(null);
  const [productImage, setProductImage] = useState("");

  const loadDashboard = () => {
    const token = window.localStorage.getItem("lactora-token");

    if (!token) {
      setStatus("Login as a vendor to view your dashboard.");
      return;
    }

    setStatus("Loading vendor dashboard...");

    fetch(`${API_URL}/api/vendor/dashboard`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(async (response) => {
        const body = await response.json();

        if (!response.ok) {
          throw new Error(body.message || "Unable to load vendor dashboard.");
        }

        setData(body);
        setStatus("");
      })
      .catch((error) => {
        setStatus(error instanceof Error ? error.message : "Backend is not reachable.");
      });
  };

  useEffect(() => {
    void Promise.resolve().then(loadDashboard);
  }, []);

  const metrics = useMemo(() => {
    const vendorProducts = data?.vendor.products || [];
    const inventoryValue = vendorProducts.reduce(
      (sum, product) => sum + product.price * product.stock,
      0
    );

    return [
      { label: "Products", value: data?.metrics.products || 0, icon: PackagePlus },
      { label: "Orders", value: data?.metrics.orders || 0, icon: ShoppingBag },
      { label: "Inventory Value", value: `Rs. ${inventoryValue}`, icon: Wallet },
    ];
  }, [data]);

  const handleCreateProduct = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("");

    const token = window.localStorage.getItem("lactora-token");

    if (!token) {
      setStatus("Login as a vendor before uploading a product.");
      return;
    }

    const form = new FormData(event.currentTarget);
    const payload = {
      name: String(form.get("name") || ""),
      category: String(form.get("category") || ""),
      price: Number(form.get("price") || 0),
      unit: String(form.get("unit") || ""),
      stock: Number(form.get("stock") || 0),
      image: productImage || "/products/milk.svg",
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
      const data = await response.json();

      if (!response.ok) {
        setStatus(data.message || "Unable to upload product.");
        return;
      }

      event.currentTarget.reset();
      setProductImage("");
      setStatus(`${data.product.name} uploaded successfully. It is now waiting for admin review.`);
      loadDashboard();
    } catch {
      setStatus("Backend is not reachable. Start the backend server first.");
    }
  };

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      setProductImage("");
      return;
    }

    if (!file.type.startsWith("image/")) {
      setStatus("Please select a valid image file.");
      event.target.value = "";
      setProductImage("");
      return;
    }

    if (file.size > MAX_PRODUCT_IMAGE_SIZE) {
      setStatus("Image is too large. Please upload a product image less than 25 MB.");
      event.target.value = "";
      setProductImage("");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const imageData = String(reader.result || "");
      setProductImage(imageData);

      const previewImage = new window.Image();
      previewImage.onload = () => {
        if (
          previewImage.width !== RECOMMENDED_PRODUCT_IMAGE_WIDTH ||
          previewImage.height !== RECOMMENDED_PRODUCT_IMAGE_HEIGHT
        ) {
          setStatus(
            `For perfect product listing, please upload a high quality ${RECOMMENDED_PRODUCT_IMAGE_WIDTH} x ${RECOMMENDED_PRODUCT_IMAGE_HEIGHT} px image.`
          );
          return;
        }

        setStatus("");
      };
      previewImage.onerror = () => {
        setStatus("");
      };
      previewImage.src = imageData;
    };
    reader.onerror = () => {
      setStatus("Unable to read the selected image.");
      event.target.value = "";
      setProductImage("");
    };
    reader.readAsDataURL(file);
  };

  return (
    <main className="min-h-screen bg-black px-6 py-20 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-green-400">Vendor Dashboard</p>
            <h1 className="mt-3 text-5xl font-bold tracking-tight">
              {data?.vendor.farmName || "Your Dairy Store"}
            </h1>
            <p className="mt-3 text-zinc-400">
              Upload products, manage stock, preview images, and review seller
              operations from one workspace.
            </p>
          </div>
        </div>

        {status && <p className="mt-8 rounded-lg border border-white/10 bg-zinc-900 p-5 text-zinc-300">{status}</p>}

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {metrics.map((metric) => (
            <article
              key={metric.label}
              className="rounded-lg border border-white/10 bg-zinc-900 p-6"
            >
              <metric.icon className="text-green-400" size={28} />
              <p className="mt-5 text-zinc-400">{metric.label}</p>
              <h2 className="mt-2 text-3xl font-bold">{metric.value}</h2>
            </article>
          ))}
        </div>

        <section className="mt-12 grid gap-8 lg:grid-cols-[420px_1fr]">
          <form
            onSubmit={handleCreateProduct}
            className="h-fit rounded-lg border border-white/10 bg-zinc-900 p-6"
          >
            <h2 className="text-2xl font-bold">Upload Dairy Product</h2>
            <div className="mt-6 grid gap-4">
              <input required name="name" placeholder="Product name, e.g. Anuj Cow Milk" className="rounded-lg border border-white/10 bg-black px-4 py-3 outline-none" />
              <select required name="category" className="rounded-lg border border-white/10 bg-black px-4 py-3 outline-none">
                <option value="">Select category</option>
                <option value="Milk">Milk</option>
                <option value="Ghee">Ghee</option>
                <option value="Paneer">Paneer</option>
                <option value="Curd">Curd</option>
                <option value="Butter">Butter</option>
              </select>
              <div className="grid gap-4 sm:grid-cols-2">
                <input required name="price" type="number" placeholder="Price" className="rounded-lg border border-white/10 bg-black px-4 py-3 outline-none" />
                <input required name="stock" type="number" placeholder="Stock" className="rounded-lg border border-white/10 bg-black px-4 py-3 outline-none" />
              </div>
              <input required name="unit" placeholder="Unit, e.g. 1 litre" className="rounded-lg border border-white/10 bg-black px-4 py-3 outline-none" />
              <label className="grid cursor-pointer gap-3 rounded-lg border border-dashed border-white/15 bg-black p-4 transition hover:border-green-400/60">
                <span className="flex items-center gap-3 text-sm font-semibold text-zinc-200">
                  <ImagePlus size={20} className="text-green-400" />
                  Upload product image from PC
                </span>
                <span className="text-sm leading-relaxed text-zinc-400">
                  Please upload a high quality {RECOMMENDED_PRODUCT_IMAGE_WIDTH} x {RECOMMENDED_PRODUCT_IMAGE_HEIGHT} px image so it lists perfectly on Lactora.
                </span>
                <input
                  name="image"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="text-sm text-zinc-400 file:mr-4 file:rounded-full file:border-0 file:bg-green-500 file:px-4 file:py-2 file:font-semibold file:text-black"
                />
                {productImage && (
                  <Image
                    src={productImage}
                    alt="Selected product preview"
                    width={640}
                    height={320}
                    unoptimized
                    className="h-44 w-full rounded-lg bg-white object-contain p-2"
                  />
                )}
              </label>
              <textarea required name="description" rows={4} placeholder="Product description" className="rounded-lg border border-white/10 bg-black px-4 py-3 outline-none" />
              <button className="rounded-full bg-green-500 py-3 font-semibold text-black transition hover:bg-green-400">
                Upload Product
              </button>
              {status && <p className="text-sm text-zinc-300">{status}</p>}
            </div>
          </form>

          <div className="rounded-lg border border-white/10 bg-zinc-900">
            <div className="border-b border-white/10 p-6">
              <h2 className="text-2xl font-bold">Product Inventory</h2>
            </div>

            <div className="divide-y divide-white/10">
              {(data?.vendor.products || []).length === 0 ? (
                <div className="p-6 text-zinc-400">
                  No products uploaded yet.
                </div>
              ) : (
                data!.vendor.products.map((product) => (
                <div
                  key={product.id}
                  className="grid gap-4 p-6 md:grid-cols-[1fr_120px_120px_140px]"
                >
                  <div>
                    <h3 className="text-xl font-semibold">{product.name}</h3>
                    <p className="mt-1 text-zinc-400">{product.category}</p>
                  </div>
                  <p className="text-zinc-300">Rs. {product.price}</p>
                  <p className="text-zinc-300">{product.stock} in stock</p>
                  <span className={`h-fit w-fit rounded-full px-3 py-1 text-sm ${statusClass(product.status || "ACTIVE")}`}>
                    {readableStatus(product.status || "ACTIVE")}
                  </span>
                </div>
                ))
              )}
            </div>
          </div>
        </section>

        <section className="mt-12 rounded-lg border border-white/10 bg-zinc-900">
          <div className="border-b border-white/10 p-6">
            <h2 className="text-2xl font-bold">Incoming Orders</h2>
          </div>

          <div className="divide-y divide-white/10">
            {(data?.orderItems || []).length === 0 ? (
              <div className="p-6 text-zinc-400">No order items yet.</div>
            ) : (
              data!.orderItems.map((item) => (
                <article key={item.id} className="grid gap-4 p-6 lg:grid-cols-[1fr_auto]">
                  <div>
                    <h3 className="text-xl font-semibold">
                      Order #{item.order.id} - {item.product.name} x {item.quantity}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-400">
                      {item.order.customerName} - {item.order.city} - Rs. {item.total}
                    </p>
                    <p className="mt-1 text-sm text-zinc-500">
                      Payment {readableStatus(item.order.paymentStatus)}
                    </p>
                  </div>
                  <span className={`h-fit w-fit rounded-full px-3 py-1 text-sm ${statusClass(item.order.status)}`}>
                    {readableStatus(item.order.status)}
                  </span>
                </article>
              ))
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
