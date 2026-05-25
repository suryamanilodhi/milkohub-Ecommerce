"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { clearCart } from "@/redux/features/cart-slice";
import { RootState } from "@/redux/store";

const inputClass =
  "w-full rounded-lg border border-white/10 bg-zinc-900 px-5 py-4 outline-none transition focus:border-green-500";
const inputErrorClass = "border-red-500/80 focus:border-red-400";
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

type RazorpayResponse = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

type RazorpayOptions = {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  handler: (response: RazorpayResponse) => void;
  prefill: {
    name: string;
    contact: string;
  };
  theme: {
    color: string;
  };
  modal: {
    ondismiss: () => void;
  };
};

type CheckoutPayload = {
  customerName: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  paymentMethod: string;
  items: Array<{
    productId: number;
    quantity: number;
  }>;
};

type FormErrors = Partial<Record<"customerName" | "phone" | "address" | "city" | "pincode", string>>;

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => { open: () => void };
  }
}

function loadRazorpayScript() {
  return new Promise<boolean>((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

function getInputClass(error?: string) {
  return `${inputClass} ${error ? inputErrorClass : ""}`;
}

function validateCheckoutPayload(payload: CheckoutPayload) {
  const errors: FormErrors = {};

  if (payload.customerName.length < 2) {
    errors.customerName = "Enter the customer's full name.";
  }

  if (!/^(?:\+91[-\s]?)?[6-9]\d{9}$/.test(payload.phone)) {
    errors.phone = "Enter a valid 10 digit Indian mobile number.";
  }

  if (payload.address.length < 10) {
    errors.address = "Enter a complete delivery address.";
  }

  if (!/^[a-zA-Z\s.-]{2,}$/.test(payload.city)) {
    errors.city = "Enter a valid city.";
  }

  if (!/^\d{6}$/.test(payload.pincode)) {
    errors.pincode = "Enter a valid 6 digit pincode.";
  }

  return errors;
}

export default function CheckoutPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [paymentMethod, setPaymentMethod] = useState("razorpay");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [status, setStatus] = useState("");
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  const cartItems = useSelector((state: RootState) => state.cart.items);
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const deliveryFee = subtotal > 499 || subtotal === 0 ? 0 : 40;
  const gst = subtotal * 0.05;
  const total = subtotal + deliveryFee + gst;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("");

    if (cartItems.length === 0) {
      router.push("/products");
      return;
    }

    const token = window.localStorage.getItem("lactora-token");

    if (!token) {
      setStatus("Please login as a customer before placing the order.");
      return;
    }

    const form = new FormData(event.currentTarget);
    const payload = {
      customerName: String(form.get("customerName") || "").trim(),
      phone: String(form.get("phone") || "").trim(),
      address: String(form.get("address") || "").trim(),
      city: String(form.get("city") || "").trim(),
      pincode: String(form.get("pincode") || "").trim(),
      paymentMethod,
      items: cartItems.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
      })),
    };
    const errors = validateCheckoutPayload(payload);

    setFormErrors(errors);

    if (Object.keys(errors).length > 0) {
      setStatus("Please fix the highlighted checkout details.");
      return;
    }

    const placeOrder = async (payment?: RazorpayResponse) => {
      const response = await fetch(`${API_URL}/api/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...payload,
          paymentMethod,
          razorpayOrderId: payment?.razorpay_order_id,
          razorpayPaymentId: payment?.razorpay_payment_id,
          razorpaySignature: payment?.razorpay_signature,
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to place order.");
      }

      dispatch(clearCart());
      setOrderPlaced(true);
    };

    try {
      setLoading(true);

      if (paymentMethod === "razorpay") {
        const scriptLoaded = await loadRazorpayScript();

        if (!scriptLoaded || !window.Razorpay) {
          setStatus("Unable to load Razorpay checkout. Check your internet connection.");
          return;
        }

        const orderResponse = await fetch(`${API_URL}/api/orders/razorpay`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            items: payload.items,
          }),
        });
        const razorpayOrder = await orderResponse.json();

        if (!orderResponse.ok) {
          setStatus(
            razorpayOrder.message ||
              "Unable to start Razorpay payment. Please try Cash On Delivery or contact support."
          );
          return;
        }

        const razorpay = new window.Razorpay({
          key: razorpayOrder.keyId,
          amount: razorpayOrder.amount,
          currency: razorpayOrder.currency,
          name: "Lactora",
          description: "Fresh dairy order payment",
          order_id: razorpayOrder.orderId,
          prefill: {
            name: payload.customerName,
            contact: payload.phone,
          },
          theme: {
            color: "#22c55e",
          },
          modal: {
            ondismiss: () => {
              setLoading(false);
              setStatus("Payment was cancelled before completion.");
            },
          },
          handler: async (payment) => {
            try {
              await placeOrder(payment);
            } catch (error) {
              setStatus(
                error instanceof Error
                  ? error.message
                  : "Payment succeeded, but order confirmation failed. Please contact support."
              );
            } finally {
              setLoading(false);
            }
          },
        });

        razorpay.open();
        return;
      }

      await placeOrder();
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Backend is not reachable. Start the backend server first."
      );
    } finally {
      if (paymentMethod !== "razorpay") {
        setLoading(false);
      }
    }
  };

  if (orderPlaced) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black px-6 text-white">
        <section className="max-w-xl rounded-lg border border-white/10 bg-zinc-900 p-8 text-center">
          <p className="text-green-400">Order Confirmed</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight">
            Your dairy order is placed
          </h1>
          <p className="mt-4 text-zinc-400">
            A Lactora delivery partner will call before dispatch. We have sent
            your order to the marketplace team and vendor for delivery.
          </p>
          <Link
            href="/orders"
            className="mt-8 inline-flex rounded-full bg-green-500 px-7 py-3 font-semibold text-black transition hover:bg-green-400"
          >
            Track Order
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black px-6 py-20 text-white">
      <form
        onSubmit={handleSubmit}
        className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_400px]"
      >
        <section>
          <p className="text-green-400">Secure Checkout</p>
          <h1 className="mt-3 text-5xl font-bold tracking-tight">
            Delivery Details
          </h1>

          <div className="mt-10 grid gap-6">
            <div>
              <input
                required
                name="customerName"
                type="text"
                placeholder="Full Name"
                className={getInputClass(formErrors.customerName)}
                aria-invalid={Boolean(formErrors.customerName)}
              />
              {formErrors.customerName && (
                <p className="mt-2 text-sm text-red-300">{formErrors.customerName}</p>
              )}
            </div>

            <div>
              <input
                required
                name="phone"
                type="tel"
                inputMode="tel"
                placeholder="Phone Number"
                className={getInputClass(formErrors.phone)}
                aria-invalid={Boolean(formErrors.phone)}
              />
              {formErrors.phone && <p className="mt-2 text-sm text-red-300">{formErrors.phone}</p>}
            </div>

            <div>
              <textarea
                required
                name="address"
                placeholder="Full Address"
                rows={5}
                className={getInputClass(formErrors.address)}
                aria-invalid={Boolean(formErrors.address)}
              />
              {formErrors.address && (
                <p className="mt-2 text-sm text-red-300">{formErrors.address}</p>
              )}
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <input
                  required
                  name="city"
                  type="text"
                  placeholder="City"
                  className={getInputClass(formErrors.city)}
                  aria-invalid={Boolean(formErrors.city)}
                />
                {formErrors.city && (
                  <p className="mt-2 text-sm text-red-300">{formErrors.city}</p>
                )}
              </div>

              <div>
                <input
                  required
                  name="pincode"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="Pincode"
                  className={getInputClass(formErrors.pincode)}
                  aria-invalid={Boolean(formErrors.pincode)}
                />
                {formErrors.pincode && (
                  <p className="mt-2 text-sm text-red-300">{formErrors.pincode}</p>
                )}
              </div>
            </div>

            <div className="mt-6">
              <h2 className="text-2xl font-bold">Payment Method</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  ["razorpay", "Razorpay / UPI"],
                  ["cod", "Cash On Delivery"],
                ].map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setPaymentMethod(value)}
                    className={`rounded-lg border px-6 py-4 text-left transition ${
                      paymentMethod === value
                        ? "border-green-500 bg-green-500/10 text-green-400"
                        : "border-white/10 text-zinc-300 hover:bg-white/5"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <aside className="h-fit rounded-lg border border-white/10 bg-zinc-900 p-8">
          <h2 className="text-3xl font-bold">Order Summary</h2>

          <div className="mt-8 flex flex-col gap-5">
            {cartItems.length === 0 ? (
              <p className="text-zinc-400">No items in cart.</p>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between text-zinc-300"
                >
                  <div>
                    <p>{item.name}</p>
                    <p className="text-sm text-zinc-500">{item.vendorName}</p>
                    <p className="text-sm text-zinc-500">Qty {item.quantity}</p>
                  </div>
                  <p>Rs. {item.price * item.quantity}</p>
                </div>
              ))
            )}
          </div>

          <div className="my-8 border-t border-white/10" />

          <div className="flex flex-col gap-4 text-zinc-300">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span>Rs. {subtotal}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>GST 5%</span>
              <span>Rs. {gst.toFixed(0)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Delivery</span>
              <span>{deliveryFee === 0 ? "Free" : `Rs. ${deliveryFee}`}</span>
            </div>
          </div>

          <div className="my-8 border-t border-white/10" />

          <div className="flex items-center justify-between text-2xl font-bold">
            <span>Total</span>
            <span className="text-green-400">Rs. {total.toFixed(0)}</span>
          </div>

          <button
            type="submit"
            disabled={loading || cartItems.length === 0}
            className="mt-8 w-full rounded-full bg-green-500 py-4 font-semibold text-black transition hover:bg-green-400 disabled:cursor-not-allowed disabled:bg-zinc-600"
          >
            {loading ? "Processing..." : paymentMethod === "razorpay" ? "Pay & Place Order" : "Place Order"}
          </button>

          {status && <p className="mt-4 text-sm text-zinc-300">{status}</p>}
        </aside>
      </form>
    </main>
  );
}
