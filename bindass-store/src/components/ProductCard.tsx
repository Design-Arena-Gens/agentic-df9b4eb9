"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/data/storeData";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/product/${product.slug}`}
      className="group flex flex-col rounded-3xl bg-white p-4 shadow-[0_25px_45px_rgba(15,23,42,0.08)] transition-transform duration-200 hover:-translate-y-1"
    >
      <div className="relative overflow-hidden rounded-2xl bg-slate-100">
        <Image
          src={product.image}
          alt={product.name}
          width={480}
          height={480}
          className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
          priority={product.featured}
        />
        {product.badges?.map((badge) => (
          <span
            key={badge}
            className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#FF4C29]"
          >
            {badge}
          </span>
        ))}
      </div>
      <div className="mt-4 flex flex-col gap-2">
        <h3 className="text-base font-semibold text-slate-900">
          {product.name}
        </h3>
        <p className="text-sm text-slate-500 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between pt-1">
          <span className="text-lg font-bold text-slate-900">
            ₹{product.price.toFixed(0)}
          </span>
          <span className="flex items-center gap-1 rounded-full bg-[#FF4C29]/10 px-3 py-1 text-xs font-semibold text-[#FF4C29]">
            ★ {product.rating.toFixed(1)} ({product.reviews})
          </span>
        </div>
      </div>
    </Link>
  );
}
