import Image from "next/image";
import Link from "next/link";
import { categories, products } from "@/data/storeData";

export default function CategoriesPage() {
  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-4">
        <h1 className="text-2xl font-semibold text-slate-900">
          Shop by Category
        </h1>
        <p className="text-sm text-slate-500">
          Explore curated picks across every vibe. Dive into the collections
          that keep your lifestyle bold and bindass.
        </p>
      </section>

      <div className="flex flex-col gap-12">
        {categories.map((category) => {
          const categoryProducts = products.filter(
            (product) => product.category === category.slug
          );

          return (
            <section
              key={category.slug}
              id={category.slug}
              className="flex flex-col gap-6"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative h-16 w-16 overflow-hidden rounded-2xl">
                    <Image
                      src={category.image}
                      alt={category.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-slate-900">
                      {category.title}
                    </h2>
                    <p className="text-sm text-slate-500">
                      {category.description}
                    </p>
                  </div>
                </div>
                <Link
                  href={`/home`}
                  className="text-sm font-semibold text-[#FF4C29]"
                >
                  View Highlights
                </Link>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {categoryProducts.slice(0, 3).map((product) => (
                  <Link
                    key={product.id}
                    href={`/product/${product.slug}`}
                    className="group rounded-3xl bg-white p-4 shadow-[0_20px_45px_rgba(15,23,42,0.08)]"
                  >
                    <div className="relative h-44 overflow-hidden rounded-2xl bg-slate-100">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-4 flex flex-col gap-2">
                      <h3 className="text-base font-semibold text-slate-900">
                        {product.name}
                      </h3>
                      <p className="text-sm text-slate-500 line-clamp-2">
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-slate-900">
                          ₹{product.price.toFixed(0)}
                        </span>
                        <span className="text-xs font-semibold text-[#FF4C29]">
                          ★ {product.rating.toFixed(1)}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
