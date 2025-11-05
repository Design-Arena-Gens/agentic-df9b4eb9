"use client";

import { useMemo, useState } from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { products } from "@/data/storeData";
import { cn } from "@/lib/utils";

export function SearchBar() {
  const [query, setQuery] = useState("");
  const suggestions = useMemo(() => {
    if (!query.trim()) {
      return [];
    }
    const normalized = query.toLowerCase();
    return products
      .filter((product) =>
        [product.name, product.category, product.description].some((value) =>
          value.toLowerCase().includes(normalized)
        )
      )
      .slice(0, 5);
  }, [query]);

  return (
    <div className="relative">
      <div className="flex items-center rounded-full bg-slate-100 px-4 py-3 shadow-inner shadow-slate-200/70 focus-within:bg-white focus-within:shadow-[0_15px_35px_rgba(15,23,42,0.08)]">
        <MagnifyingGlassIcon className="mr-3 h-5 w-5 text-slate-400" />
        <input
          className="flex-1 bg-transparent text-sm font-medium text-slate-700 outline-none placeholder:text-slate-400"
          placeholder="Search Bindass Store"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      <div
        className={cn(
          "absolute inset-x-0 top-full z-10 mt-2 overflow-hidden rounded-2xl bg-white shadow-[0_20px_45px_rgba(15,23,42,0.12)]",
          suggestions.length ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        {suggestions.map((suggestion) => (
          <Link
            key={suggestion.id}
            href={`/product/${suggestion.slug}`}
            className="flex items-center justify-between px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            onClick={() => setQuery("")}
          >
            <span>{suggestion.name}</span>
            <span className="text-xs font-semibold text-[#FF4C29]">
              ₹{suggestion.price.toFixed(0)}
            </span>
          </Link>
        ))}
        {query && !suggestions.length ? (
          <div className="px-4 py-3 text-sm text-slate-400">
            No products match your search yet.
          </div>
        ) : null}
      </div>
    </div>
  );
}
