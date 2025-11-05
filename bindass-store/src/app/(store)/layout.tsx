import type { ReactNode } from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { BottomNav } from "@/components/BottomNav";
import { ShoppingBagIcon, BellAlertIcon } from "@heroicons/react/24/outline";

export default function StoreLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col bg-white pb-28">
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 px-4 py-4 backdrop-blur">
        <div className="flex items-center justify-between">
          <BrandLogo />
          <div className="flex items-center gap-3">
            <Link
              href="/cart"
              className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 transition hover:bg-[#FF4C29]/10 hover:text-[#FF4C29]"
            >
              <ShoppingBagIcon className="h-5 w-5" />
            </Link>
            <button className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 transition hover:bg-[#FF4C29]/10 hover:text-[#FF4C29]">
              <BellAlertIcon className="h-5 w-5" />
            </button>
            <Link
              href="/checkout"
              className="hidden rounded-full bg-[#FF4C29] px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-[#FF4C29]/40 transition hover:scale-[1.02] sm:inline-flex"
            >
              Checkout
            </Link>
          </div>
        </div>
      </header>
      <main className="relative flex-1 px-4 pb-10 pt-6 sm:px-6">{children}</main>
      <BottomNav />
    </div>
  );
}
