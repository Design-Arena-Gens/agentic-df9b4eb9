import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/storeData";

interface ProductPageProps {
  params: { slug: string };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = products.find((item) => item.slug === params.slug);

  if (!product) {
    return notFound();
  }

  const recommendations = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);

  return (
    <div className="flex flex-col gap-12">
      <div className="grid gap-8 md:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col gap-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-slate-100">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[product.image, ...recommendations.map((item) => item.image)]
              .slice(0, 3)
              .map((image, index) => (
                <div
                  key={index}
                  className="relative h-24 overflow-hidden rounded-2xl bg-slate-100"
                >
                  <Image src={image} alt="Gallery" fill className="object-cover" />
                </div>
              ))}
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <span className="w-fit rounded-full bg-[#FF4C29]/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#FF4C29]">
            {product.category}
          </span>
          <div className="flex flex-col gap-3">
            <h1 className="text-3xl font-bold text-slate-900">{product.name}</h1>
            <p className="text-sm text-slate-500">{product.description}</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-3xl font-extrabold text-slate-900">
              ₹{product.price.toFixed(0)}
            </span>
            <span className="flex items-center gap-2 rounded-full bg-slate-100 px-4 py-1 text-sm font-semibold text-slate-700">
              ★ {product.rating.toFixed(1)} ({product.reviews} reviews)
            </span>
          </div>
          <div className="grid gap-4">
            <div className="rounded-3xl bg-slate-50 px-5 py-4 text-sm text-slate-600">
              Free express delivery by <strong>tomorrow</strong> · 15-day easy
              returns · Pay later with Bindass Pay EMI
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {["Material", "Care", "Fit", "Warranty"].map((label) => (
                <div
                  key={label}
                  className="flex flex-col gap-1 rounded-2xl bg-white px-4 py-3 text-sm shadow-[0_15px_35px_rgba(15,23,42,0.08)]"
                >
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {label}
                  </span>
                  <span className="font-medium text-slate-600">
                    {label === "Material" && "Organic cotton blend"}
                    {label === "Care" && "Dry clean recommended"}
                    {label === "Fit" && "Relaxed tailored fit"}
                    {label === "Warranty" && "Bindass Promise: 6 months"}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button className="rounded-full bg-[#FF4C29] px-8 py-3 text-sm font-semibold uppercase tracking-wide text-white shadow-lg shadow-[#FF4C29]/40 transition hover:scale-[1.02]">
              Add to Cart
            </button>
            <Link
              href="/checkout"
              className="rounded-full border border-[#FF4C29] px-8 py-3 text-sm font-semibold uppercase tracking-wide text-[#FF4C29] transition hover:bg-[#FF4C29]/10"
            >
              Buy Now
            </Link>
            <button className="text-sm font-semibold text-slate-500">
              Save to Wishlist
            </button>
          </div>
        </div>
      </div>

      <section className="flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">
            More from this vibe
          </h2>
          <Link href="/categories" className="text-sm font-semibold text-[#FF4C29]">
            Explore all
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {recommendations.map((item) => (
            <Link
              key={item.id}
              href={`/product/${item.slug}`}
              className="group rounded-3xl bg-white p-4 shadow-[0_20px_45px_rgba(15,23,42,0.08)]"
            >
              <div className="relative h-40 overflow-hidden rounded-2xl bg-slate-100">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="mt-3 flex flex-col gap-1">
                <h3 className="text-sm font-semibold text-slate-900">
                  {item.name}
                </h3>
                <span className="text-xs font-semibold text-slate-500">
                  ₹{item.price.toFixed(0)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
