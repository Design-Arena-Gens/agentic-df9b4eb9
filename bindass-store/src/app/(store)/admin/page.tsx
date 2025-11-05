"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import { products } from "@/data/storeData";

const emptyForm = {
  name: "",
  price: "",
  category: "fashion",
  status: "Draft",
};

export default function AdminPage() {
  const [form, setForm] = useState(emptyForm);
  const [items, setItems] = useState(products.slice(0, 5));

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name || !form.price) return;
    setItems((prev) => [
      {
        id: `draft-${Date.now()}`,
        name: form.name,
        slug: form.name.toLowerCase().replace(/\s+/g, "-"),
        price: Number(form.price),
        rating: 0,
        reviews: 0,
        category: form.category as (typeof products)[number]["category"],
        description: "Draft product created via admin panel.",
        image:
          "https://images.unsplash.com/photo-1475180098004-ca77a66827be?auto=format&fit=crop&w=1200&q=80",
        badges: [form.status],
      },
      ...prev,
    ]);
    setForm(emptyForm);
  };

  const remove = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-slate-900">
          Admin Control
        </h1>
        <p className="text-sm text-slate-500">
          Manage catalog drops, tweak pricing, and stay on top of orders with a
          single glance.
        </p>
      </header>

      <section className="glass-card">
        <form className="grid gap-4 md:grid-cols-4" onSubmit={handleSubmit}>
          <div className="md:col-span-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Product Name
            </label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Bindass limited drop"
              className="mt-2 w-full rounded-2xl border border-transparent bg-slate-50 px-4 py-3 text-sm text-slate-600 outline-none transition focus:border-[#FF4C29] focus:bg-white"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Price
            </label>
            <input
              name="price"
              value={form.price}
              onChange={handleChange}
              type="number"
              placeholder="₹199"
              className="mt-2 w-full rounded-2xl border border-transparent bg-slate-50 px-4 py-3 text-sm text-slate-600 outline-none transition focus:border-[#FF4C29] focus:bg-white"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Category
            </label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-transparent bg-slate-50 px-4 py-3 text-sm text-slate-600 outline-none transition focus:border-[#FF4C29] focus:bg-white"
            >
              <option value="fashion">Fashion</option>
              <option value="electronics">Electronics</option>
              <option value="beauty">Beauty</option>
              <option value="home">Home</option>
              <option value="accessories">Accessories</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Status
            </label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-transparent bg-slate-50 px-4 py-3 text-sm text-slate-600 outline-none transition focus:border-[#FF4C29] focus:bg-white"
            >
              <option value="Draft">Draft</option>
              <option value="Live">Live</option>
              <option value="Archived">Archived</option>
            </select>
          </div>
          <button
            type="submit"
            className="md:col-span-4 mt-2 rounded-full bg-[#FF4C29] px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white shadow-lg shadow-[#FF4C29]/40 transition hover:scale-[1.01]"
          >
            Add Product
          </button>
        </form>
      </section>

      <section className="glass-card flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">Catalog</h2>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            {items.length} listings
          </span>
        </div>
        <div className="overflow-hidden rounded-3xl">
          <table className="min-w-full divide-y divide-slate-100 text-sm">
            <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-widest text-slate-400">
              <tr>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {items.map((item) => (
                <tr key={item.id}>
                  <td className="px-4 py-4 font-semibold text-slate-700">
                    {item.name}
                  </td>
                  <td className="px-4 py-4 text-slate-500">
                    {item.category.toUpperCase()}
                  </td>
                  <td className="px-4 py-4 font-semibold text-slate-700">
                    ₹{item.price.toFixed(0)}
                  </td>
                  <td className="px-4 py-4 text-slate-500">
                    {item.badges?.[0] ?? "Live"}
                  </td>
                  <td className="px-4 py-4 text-right">
                    <button
                      onClick={() => remove(item.id)}
                      className="text-xs font-semibold uppercase tracking-wider text-[#FF4C29]"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
