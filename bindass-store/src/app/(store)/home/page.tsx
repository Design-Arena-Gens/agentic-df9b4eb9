import { HeroBanner } from "@/components/HeroBanner";
import { SearchBar } from "@/components/SearchBar";
import { ProductCard } from "@/components/ProductCard";
import { CategoryGrid } from "@/components/CategoryCard";
import { products } from "@/data/storeData";

export default function HomePage() {
  const featured = products.filter((product) => product.featured);
  const trending = products.filter((product) => product.trending);

  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-6">
        <SearchBar />
        <HeroBanner />
      </section>

      <section className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">
            Featured Drops
          </h2>
          <span className="text-sm font-medium text-[#FF4C29]">View all</span>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">
            Shop by Vibe
          </h2>
          <span className="text-sm font-medium text-[#FF4C29]">
            Explore more
          </span>
        </div>
        <CategoryGrid />
      </section>

      <section className="flex flex-col gap-6 pb-10">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">
            Trending Now
          </h2>
          <span className="text-sm font-medium text-[#FF4C29]">
            Refresh feed
          </span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {trending.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
