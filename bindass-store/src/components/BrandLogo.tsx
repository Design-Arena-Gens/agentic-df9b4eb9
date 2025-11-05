"use client";

import Link from "next/link";

export function BrandLogo() {
  return (
    <Link href="/home" className="flex items-center gap-2">
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FF4C29] text-white shadow-lg shadow-[#FF4C29]/40">
        B
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-xl font-extrabold text-slate-900">
          Bindass Store
        </span>
        <span className="text-xs font-medium uppercase tracking-widest text-[#FF4C29]">
          Shop Smart
        </span>
      </div>
    </Link>
  );
}
