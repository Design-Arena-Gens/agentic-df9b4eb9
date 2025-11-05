"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/storeData";

const initialCart = [
  { productId: "p-velvet-jacket", quantity: 1 },
  { productId: "p-smartbuds", quantity: 2 },
];

export default function CartPage() {
  const [items, setItems] = useState(initialCart);

  const cartItems = useMemo(() => {
    return items
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        return { ...product, quantity: item.quantity };
      })
      .filter(
        (
          item
        ): item is (typeof products)[number] & {
          quantity: number;
        } => Boolean(item)
      );
  }, [items]);

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const delivery = subtotal > 0 ? 4.99 : 0;
  const total = subtotal + delivery;

  const updateQuantity = (productId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: Math.max(1, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.productId !== productId));
  };

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-slate-900">Your Cart</h1>
        <p className="text-sm text-slate-500">
          Review picks before checkout. Adjust quantities or keep exploring.
        </p>
      </header>

      <div className="flex flex-col gap-5">
        {cartItems.length ? (
          cartItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-4 rounded-3xl bg-white p-4 shadow-[0_20px_45px_rgba(15,23,42,0.08)] sm:flex-row sm:items-center"
            >
              <div className="relative h-28 w-full overflow-hidden rounded-2xl bg-slate-100 sm:h-24 sm:w-32">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <h3 className="text-base font-semibold text-slate-900">
                    {item.name}
                  </h3>
                  <span className="text-sm text-slate-400">
                    {item.category.toUpperCase()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-slate-900">
                    ₹{item.price.toFixed(0)}
                  </span>
                  <div className="flex items-center gap-3 rounded-full bg-slate-100 px-3 py-2">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="rounded-full bg-white px-2 py-1 text-sm font-bold text-slate-600 shadow"
                    >
                      −
                    </button>
                    <span className="text-sm font-semibold text-slate-900">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="rounded-full bg-[#FF4C29] px-2 py-1 text-sm font-bold text-white shadow"
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="self-start text-xs font-semibold uppercase tracking-wider text-slate-400 hover:text-[#FF4C29]"
                >
                  Remove
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-3xl bg-slate-50 p-10 text-center">
            <p className="text-sm font-medium text-slate-400">
              Cart looks empty. Add some bindass picks!
            </p>
          </div>
        )}
      </div>

      <aside className="glass-card flex flex-col gap-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-500">Subtotal</span>
          <span className="font-semibold text-slate-900">
            ₹{subtotal.toFixed(0)}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-500">Delivery</span>
          <span className="font-semibold text-slate-900">
            ₹{delivery.toFixed(0)}
          </span>
        </div>
        <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-base font-bold text-slate-900">
          <span>Total</span>
          <span>₹{total.toFixed(0)}</span>
        </div>
        <Link
          href="/checkout"
          className="mt-2 flex items-center justify-center rounded-full bg-[#FF4C29] px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white shadow-lg shadow-[#FF4C29]/40 transition hover:scale-[1.01]"
        >
          Proceed to Checkout
        </Link>
      </aside>
    </div>
  );
}
