"use client";

import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/storeData";

export function CategoryGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {categories.map((category) => (
        <Link
          key={category.slug}
          href={`/categories#${category.slug}`}
          className="group relative overflow-hidden rounded-3xl bg-slate-100"
        >
          <Image
            src={category.image}
            alt={category.title}
            width={600}
            height={400}
            className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/5" />
          <div className="absolute inset-x-0 bottom-0 p-5">
            <h3 className="text-lg font-semibold text-white">
              {category.title}
            </h3>
            <p className="text-sm text-white/70">{category.description}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
