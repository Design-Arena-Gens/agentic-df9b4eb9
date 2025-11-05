import Link from "next/link";

const orders = [
  {
    id: "ORD-1024",
    date: "Mar 2, 2024",
    total: "₹428",
    status: "Out for delivery",
  },
  {
    id: "ORD-0991",
    date: "Feb 21, 2024",
    total: "₹1,245",
    status: "Delivered",
  },
];

const wishlist = [
  "Aurora Smartwatch S3",
  "Signature Leather Tote",
  "Nordic Stoneware Set",
];

export default function ProfilePage() {
  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-3">
        <h1 className="text-2xl font-semibold text-slate-900">Hi, Ananya!</h1>
        <p className="text-sm text-slate-500">
          Keep tabs on your orders, wishlist the next big thing, and fine-tune
          account preferences.
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <div className="glass-card flex-1 min-w-[220px]">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Loyalty Tier
            </p>
            <h3 className="mt-2 text-lg font-bold text-slate-900">Bindass+ Gold</h3>
            <p className="mt-1 text-sm text-slate-500">3,280 points</p>
          </div>
          <div className="glass-card flex-1 min-w-[220px]">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Upcoming Delivery
            </p>
            <h3 className="mt-2 text-lg font-bold text-slate-900">
              ARR-2031 • Tomorrow
            </h3>
            <p className="mt-1 text-sm text-slate-500">Track in real-time →</p>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">
            Recent Orders
          </h2>
          <Link href="#" className="text-sm font-semibold text-[#FF4C29]">
            View all
          </Link>
        </div>
        <div className="flex flex-col gap-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="flex flex-col gap-2 rounded-3xl bg-white p-5 shadow-[0_20px_45px_rgba(15,23,42,0.08)] sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {order.id}
                </p>
                <h3 className="text-base font-semibold text-slate-900">
                  {order.total}
                </h3>
                <p className="text-sm text-slate-500">Placed {order.date}</p>
              </div>
              <span className="flex w-fit rounded-full bg-[#FF4C29]/10 px-4 py-2 text-xs font-semibold text-[#FF4C29]">
                {order.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">Wishlist</h2>
          <Link href="#" className="text-sm font-semibold text-[#FF4C29]">
            Manage
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {wishlist.map((item) => (
            <div
              key={item}
              className="flex items-center justify-between rounded-3xl bg-slate-50 px-5 py-4"
            >
              <p className="text-sm font-medium text-slate-600">{item}</p>
              <Link
                href="/cart"
                className="text-xs font-semibold uppercase tracking-wider text-[#FF4C29]"
              >
                Quick add
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="glass-card flex flex-col gap-4">
        <h2 className="text-xl font-semibold text-slate-900">Account</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            "Personal Details",
            "Payment methods",
            "Saved addresses",
            "Notifications",
            "Support",
            "Sign out",
          ].map((item) => (
            <button
              key={item}
              className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-[#FF4C29]/10 hover:text-[#FF4C29]"
            >
              {item}
              <span className="text-lg">→</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
