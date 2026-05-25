"use client";

import { X } from "lucide-react";
import { FormEvent, useState } from "react";

import { useAuth } from "@/lib/auth";

type Props = {
  open: boolean;
  setOpen: (value: boolean) => void;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function AuthModal({ open, setOpen }: Props) {
  const { login } = useAuth();
  const [isSignup, setIsSignup] = useState(false);
  const [role, setRole] = useState<"CUSTOMER" | "VENDOR">("CUSTOMER");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("");
    setLoading(true);

    const form = new FormData(event.currentTarget);
    const payload = {
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      password: String(form.get("password") || ""),
      role,
      farmName: String(form.get("farmName") || ""),
      city: String(form.get("city") || ""),
      phone: String(form.get("phone") || ""),
    };

    try {
      const endpoint = isSignup ? "/api/auth/register" : "/api/auth/login";
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();

      if (!response.ok) {
        setStatus(data.message || "Authentication failed");
        return;
      }

      login({ token: data.token, user: data.user });
      setStatus(isSignup ? "Account created successfully" : "Login successful");
      setOpen(false);
    } catch {
      setStatus("Backend is not reachable. Start the backend server first.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 px-6 backdrop-blur-sm">
      <section className="relative w-full max-w-md rounded-lg border border-white/10 bg-zinc-900 p-8 shadow-2xl">
        <button
          type="button"
          aria-label="Close authentication modal"
          onClick={() => setOpen(false)}
          className="absolute right-6 top-6 text-zinc-400 transition hover:text-white"
        >
          <X size={24} />
        </button>

        <p className="text-green-400">Welcome To Lactora</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight text-white">
          {isSignup ? "Create Account" : "Login"}
        </h2>
        <p className="mt-3 text-zinc-400">
          {isSignup
            ? "Create your account for faster checkout."
            : "Access your Lactora account."}
        </p>

        <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-5">
          {isSignup && (
            <>
              <div className="grid grid-cols-2 gap-3">
                {[
                  ["CUSTOMER", "Customer"],
                  ["VENDOR", "Vendor"],
                ].map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setRole(value as "CUSTOMER" | "VENDOR")}
                    className={`rounded-lg border px-4 py-3 text-sm transition ${
                      role === value
                        ? "border-green-500 bg-green-500/10 text-green-400"
                        : "border-white/10 text-zinc-300"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <input
                required
                name="name"
                type="text"
                placeholder="Full Name"
                className="rounded-lg border border-white/10 bg-black px-6 py-4 text-white outline-none transition focus:border-green-500"
              />
            </>
          )}

          {isSignup && role === "VENDOR" && (
            <>
              <input
                required
                name="farmName"
                type="text"
                placeholder="Farm / Shop Name"
                className="rounded-lg border border-white/10 bg-black px-6 py-4 text-white outline-none transition focus:border-green-500"
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  required
                  name="city"
                  type="text"
                  placeholder="City"
                  className="rounded-lg border border-white/10 bg-black px-6 py-4 text-white outline-none transition focus:border-green-500"
                />
                <input
                  required
                  name="phone"
                  type="tel"
                  placeholder="Phone"
                  className="rounded-lg border border-white/10 bg-black px-6 py-4 text-white outline-none transition focus:border-green-500"
                />
              </div>
            </>
          )}

          <input
            required
            name="email"
            type="email"
            placeholder="Email Address"
            className="rounded-lg border border-white/10 bg-black px-6 py-4 text-white outline-none transition focus:border-green-500"
          />

          <input
            required
            name="password"
            type="password"
            minLength={6}
            placeholder="Password"
            className="rounded-lg border border-white/10 bg-black px-6 py-4 text-white outline-none transition focus:border-green-500"
          />

          {status && <p className="text-sm text-zinc-300">{status}</p>}

          <button
            type="submit"
            disabled={loading}
            className="rounded-full bg-green-500 py-4 font-semibold text-black transition hover:bg-green-400 disabled:cursor-not-allowed disabled:bg-zinc-600"
          >
            {loading ? "Please wait..." : isSignup ? "Create Account" : "Login"}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-zinc-400">
          {isSignup ? "Already have an account?" : "Don't have an account?"}
          <button
            type="button"
            onClick={() => {
              setStatus("");
              setIsSignup(!isSignup);
            }}
            className="ml-2 text-green-400"
          >
            {isSignup ? "Login" : "Sign Up"}
          </button>
        </p>
      </section>
    </div>
  );
}
