"use client";

import { useState } from "react";
import Link from "next/link";
import { products } from "@/data/storeData";

const orderItems = [
  { productId: "p-velvet-jacket", quantity: 1 },
  { productId: "p-smartbuds", quantity: 1 },
];

const paymentMethods = [
  { id: "cod", label: "Cash on Delivery (COD)" },
  { id: "upi", label: "UPI Apps (GPay, PhonePe, Paytm)" },
  { id: "card", label: "Credit / Debit Card" },
];

export default function CheckoutPage() {
  const [selectedPayment, setSelectedPayment] = useState("upi");

  const summary = orderItems.map((item) => {
    const product = products.find((p) => p.id === item.productId);
    if (!product) return null;
    return { ...product, quantity: item.quantity };
  });

  const subtotal = summary.reduce((acc, item) => {
    if (!item) return acc;
    return acc + item.price * item.quantity;
  }, 0);
  const shipping = 4.99;
  const discount = 20;
  const total = subtotal + shipping - discount;

  return (
    <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
      <div className="flex flex-col gap-8">
        <section className="glass-card flex flex-col gap-6">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">
              Checkout
            </h1>
            <p className="text-sm text-slate-500">
              One step away from living the Bindass life. Confirm delivery
              essentials and lock in your payment vibe.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Full Name
              </label>
              <input
                className="rounded-2xl border border-transparent bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-[#FF4C29] focus:bg-white"
                defaultValue="Ananya Kapoor"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Email
              </label>
              <input
                className="rounded-2xl border border-transparent bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-[#FF4C29] focus:bg-white"
                defaultValue="ananya@bindass.com"
                type="email"
              />
            </div>
          </div>

          <div className="grid gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Delivery Address
              </label>
              <textarea
                className="min-h-[120px] rounded-2xl border border-transparent bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-[#FF4C29] focus:bg-white"
                defaultValue="Bindass Heights, Tower B, Koramangala, Bengaluru - 560034"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Delivery Slot
              </label>
              <select className="rounded-2xl border border-transparent bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-[#FF4C29] focus:bg-white">
                <option>Tomorrow, 10am - 2pm</option>
                <option>Tomorrow, 2pm - 6pm</option>
                <option>Tomorrow, 6pm - 9pm</option>
                <option>Schedule later</option>
              </select>
            </div>
          </div>
        </section>

        <section className="glass-card flex flex-col gap-4">
          <h2 className="text-xl font-semibold text-slate-900">
            Payment Options
          </h2>
          <p className="text-sm text-slate-500">
            Secure payments powered by Bindass Pay. Choose your go-to method and
            we&apos;ll lock it for future drops.
          </p>
          <div className="grid gap-3">
            {paymentMethods.map((method) => (
              <button
                key={method.id}
                onClick={() => setSelectedPayment(method.id)}
                className={`flex items-center justify-between rounded-2xl border px-4 py-4 text-left text-sm font-semibold transition ${
                  selectedPayment === method.id
                    ? "border-[#FF4C29] bg-[#FF4C29]/10 text-[#FF4C29]"
                    : "border-transparent bg-slate-50 text-slate-600 hover:border-slate-200"
                }`}
              >
                {method.label}
                {selectedPayment === method.id ? <span>✔</span> : <span>→</span>}
              </button>
            ))}
          </div>
          {selectedPayment === "card" && (
            <div className="grid gap-3 md:grid-cols-2">
              <input
                className="rounded-2xl border border-transparent bg-white px-4 py-3 text-sm text-slate-700 outline-none shadow-sm transition focus:border-[#FF4C29]"
                placeholder="Card Number"
              />
              <input
                className="rounded-2xl border border-transparent bg-white px-4 py-3 text-sm text-slate-700 outline-none shadow-sm transition focus:border-[#FF4C29]"
                placeholder="Name on Card"
              />
              <input
                className="rounded-2xl border border-transparent bg-white px-4 py-3 text-sm text-slate-700 outline-none shadow-sm transition focus:border-[#FF4C29]"
                placeholder="MM/YY"
              />
              <input
                className="rounded-2xl border border-transparent bg-white px-4 py-3 text-sm text-slate-700 outline-none shadow-sm transition focus:border-[#FF4C29]"
                placeholder="CVV"
                type="password"
              />
            </div>
          )}
        </section>
      </div>

      <aside className="glass-card flex flex-col gap-5 self-start">
        <h2 className="text-xl font-semibold text-slate-900">
          Order Summary
        </h2>
        <div className="flex flex-col gap-4">
          {summary.map((item) =>
            item ? (
              <div
                key={item.id}
                className="flex items-center justify-between text-sm text-slate-600"
              >
                <div className="flex flex-col">
                  <span className="font-semibold text-slate-900">
                    {item.name}
                  </span>
                  <span className="text-xs text-slate-400">
                    Qty {item.quantity}
                  </span>
                </div>
                <span className="font-semibold text-slate-900">
                  ₹{(item.price * item.quantity).toFixed(0)}
                </span>
              </div>
            ) : null
          )}
        </div>
        <div className="flex flex-col gap-3 border-t border-slate-100 pt-3 text-sm text-slate-500">
          <div className="flex items-center justify-between">
            <span>Subtotal</span>
            <span className="font-semibold text-slate-900">
              ₹{subtotal.toFixed(0)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span>Shipping</span>
            <span className="font-semibold text-slate-900">
              ₹{shipping.toFixed(0)}
            </span>
          </div>
          <div className="flex items-center justify-between text-[#FF4C29]">
            <span>Bindass coupon</span>
            <span>−₹{discount.toFixed(0)}</span>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-base font-bold text-slate-900">
          <span>Payable today</span>
          <span>₹{total.toFixed(0)}</span>
        </div>
        <button className="mt-2 rounded-full bg-[#FF4C29] px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white shadow-lg shadow-[#FF4C29]/40 transition hover:scale-[1.01]">
          Place Order
        </button>
        <Link
          href="/cart"
          className="text-center text-xs font-semibold uppercase tracking-wider text-slate-400"
        >
          Need to adjust cart?
        </Link>
      </aside>
    </div>
  );
}
