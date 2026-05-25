"use client";

import Link from "next/link";
import { BadgeCheck, MapPin, PackageCheck, Star, Store } from "lucide-react";
import { useEffect, useState } from "react";

import { ApiVendor, fetchVendors } from "@/lib/api";

export default function VendorsPage() {
  const [vendors, setVendors] = useState<ApiVendor[]>([]);
  const [status, setStatus] = useState("Loading vendors...");

  useEffect(() => {
    fetchVendors()
      .then((data) => {
        setVendors(data.vendors);
        setStatus("");
      })
      .catch(() => {
        setVendors([]);
        setStatus("Backend is not reachable. Start the backend server first.");
      });
  }, []);

  return (
    <main className="min-h-screen bg-black px-6 py-20 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:items-end">
          <div>
            <p className="text-green-400">Marketplace Vendors</p>
            <h1 className="mt-3 text-5xl font-bold tracking-tight">
              Trusted Dairy Sellers
            </h1>
            <p className="mt-5 max-w-2xl text-zinc-400">
              Browse verified and upcoming dairy farms selling fresh products on
              Lactora.
            </p>
          </div>

          <div className="rounded-lg border border-white/10 bg-zinc-900 p-5">
            <Store className="text-green-400" size={28} />
            <p className="mt-4 text-zinc-300">
              Each seller profile connects directly to its live product list.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {status ? (
            <div className="rounded-lg border border-white/10 bg-zinc-900 p-8">
              <p className="text-zinc-300">{status}</p>
            </div>
          ) : vendors.length === 0 ? (
            <div className="rounded-lg border border-white/10 bg-zinc-900 p-8">
              <h2 className="text-2xl font-semibold">No vendors yet</h2>
              <p className="mt-3 text-zinc-400">Vendor signup records will appear here.</p>
            </div>
          ) : (
            vendors.map((vendor) => (
              <article
                key={vendor.id}
                className="rounded-lg border border-white/10 bg-zinc-900 p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-semibold">{vendor.farmName}</h2>
                    <p className="mt-1 text-zinc-400">Owner: {vendor.user?.name || "Vendor"}</p>
                  </div>

                  {vendor.verified && (
                    <BadgeCheck className="text-green-400" size={24} />
                  )}
                </div>

                <div className="mt-6 flex flex-wrap gap-3 text-sm text-zinc-300">
                  <span className="inline-flex items-center gap-2 rounded-full bg-black px-3 py-2">
                    <MapPin size={15} />
                    {vendor.city}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-black px-3 py-2">
                    <Star size={15} />
                    Active
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-black px-3 py-2">
                    <PackageCheck size={15} />
                    {vendor.verified ? "Verified" : "Reviewing"}
                  </span>
                </div>

                <p className="mt-5 text-zinc-400">{vendor.description || "Fresh dairy seller on Lactora."}</p>
                <p className="mt-3 text-zinc-500">
                  {vendor.products?.length || 0} products listed
                </p>

                <Link
                  href={`/products?vendor=${vendor.id}`}
                  className="mt-6 inline-flex rounded-full border border-white/10 px-5 py-2 font-semibold transition hover:bg-white/10"
                >
                  View Products
                </Link>
              </article>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
