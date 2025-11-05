"use client";

import Image from "next/image";
import Link from "next/link";

export function HeroBanner() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-slate-900 text-white">
      <div className="absolute inset-0 opacity-60">
        <Image
          src="https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1600&q=80"
          alt="Bindass Store Banner"
          fill
          className="object-cover"
          priority
        />
      </div>
      <div className="relative flex flex-col gap-6 p-8 sm:p-12">
        <span className="w-fit rounded-full bg-white/20 px-4 py-1 text-xs font-semibold uppercase tracking-wider">
          Shop Smart, Live Bindass
        </span>
        <h1 className="max-w-xl text-3xl font-bold leading-tight sm:text-4xl">
          Curated essentials for the bold, bright, and bindass lifestyle.
        </h1>
        <p className="max-w-lg text-sm text-white/80 sm:text-base">
          Discover limited drops, timeless staples, and everyday tech that keeps
          up with your flow. Crafted with care, delivered with flair.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/categories"
            className="rounded-full bg-[#FF4C29] px-6 py-3 text-sm font-semibold uppercase tracking-wide shadow-lg shadow-[#FF4C29]/40 transition hover:scale-[1.02]"
          >
            Explore Categories
          </Link>
          <Link
            href="/product/velvet-tailored-jacket"
            className="rounded-full bg-white/10 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white backdrop-blur transition hover:bg-white/20"
          >
            Discover Spotlight
          </Link>
        </div>
      </div>
    </section>
  );
}
