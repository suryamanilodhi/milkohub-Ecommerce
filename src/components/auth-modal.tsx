"use client";

import { X } from "lucide-react";

import { useState } from "react";

type Props = {
  open: boolean;
  setOpen: (value: boolean) => void;
};

export default function AuthModal({
  open,
  setOpen,
}: Props) {

  const [isSignup, setIsSignup] =
    useState(false);

  if (!open) return null;

  return (

    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 px-6 backdrop-blur-sm">

      <div className="relative w-full max-w-md rounded-[40px] border border-white/10 bg-zinc-900 p-8 shadow-2xl">

        {/* Close Button */}

        <button
          onClick={() => setOpen(false)}
          className="absolute right-6 top-6 text-zinc-400 transition hover:text-white"
        >
          <X size={24} />
        </button>

        {/* Heading */}

        <div>

          <p className="text-green-400">
            Welcome To MilkoHub
          </p>

          <h2 className="mt-3 text-4xl font-bold tracking-tight text-white">

            {isSignup
              ? "Create Account"
              : "Login"}

          </h2>

          <p className="mt-3 text-zinc-400">

            {isSignup
              ? "Join the premium dairy platform"
              : "Access your MilkoHub account"}

          </p>

        </div>

        {/* Form */}

        <div className="mt-10 flex flex-col gap-6">

          {isSignup && (

            <input
              type="text"
              placeholder="Full Name"
              className="rounded-2xl border border-white/10 bg-black px-6 py-4 text-white outline-none transition focus:border-green-500"
            />

          )}

          <input
            type="email"
            placeholder="Email Address"
            className="rounded-2xl border border-white/10 bg-black px-6 py-4 text-white outline-none transition focus:border-green-500"
          />

          <input
            type="password"
            placeholder="Password"
            className="rounded-2xl border border-white/10 bg-black px-6 py-4 text-white outline-none transition focus:border-green-500"
          />

          <button className="rounded-full bg-green-500 py-4 font-semibold text-black transition hover:bg-green-400">

            {isSignup
              ? "Create Account"
              : "Login"}

          </button>

        </div>

        {/* Footer */}

        <p className="mt-8 text-center text-sm text-zinc-400">

          {isSignup
            ? "Already have an account?"
            : "Don’t have an account?"}

          <span
            onClick={() =>
              setIsSignup(!isSignup)
            }
            className="ml-2 cursor-pointer text-green-400"
          >

            {isSignup
              ? "Login"
              : "Sign Up"}

          </span>

        </p>

      </div>

    </div>
  );
}