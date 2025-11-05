"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  HomeIcon,
  Squares2X2Icon,
  ShoppingCartIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline";

const navItems = [
  {
    href: "/home",
    label: "Home",
    icon: HomeIcon,
  },
  {
    href: "/categories",
    label: "Categories",
    icon: Squares2X2Icon,
  },
  {
    href: "/cart",
    label: "Cart",
    icon: ShoppingCartIcon,
  },
  {
    href: "/profile",
    label: "Profile",
    icon: UserCircleIcon,
  },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 mx-auto w-full max-w-3xl px-4 pb-6">
      <div className="flex items-center justify-between rounded-full bg-white/95 px-4 py-3 shadow-[0_18px_45px_rgba(15,23,42,0.12)] backdrop-blur-md">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href ||
            (item.href !== "/home" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 text-xs font-medium transition-all duration-200",
                isActive ? "text-[#FF4C29]" : "text-slate-400"
              )}
            >
              <span
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200",
                  isActive
                    ? "bg-[#FF4C29]/10 text-[#FF4C29]"
                    : "text-slate-400"
                )}
              >
                <Icon className="h-5 w-5" />
              </span>
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
