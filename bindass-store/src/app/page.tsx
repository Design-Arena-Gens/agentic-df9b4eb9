"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/home");
    }, 2200);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-white px-6 pb-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#ffe1d5,transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,#ffd0c1,transparent_55%)]" />

      <div className="relative flex flex-col items-center gap-10 text-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-[32px] bg-[#FF4C29] text-4xl font-black text-white shadow-[0_25px_55px_rgba(255,76,41,0.4)]">
          B
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="text-4xl font-extrabold uppercase tracking-tight text-slate-900 sm:text-5xl">
            Bindass Store
          </h1>
          <p className="text-lg font-medium text-slate-500">
            Shop Smart, Live Bindass
          </p>
        </div>
        <div className="h-1 w-24 rounded-full bg-[#FF4C29]/40">
          <div className="h-full w-12 animate-[pulse_1.5s_ease-in-out_infinite] rounded-full bg-[#FF4C29]" />
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-xs font-medium uppercase tracking-[0.3em] text-slate-400">
        Entering the Bindass universe…
      </div>
    </div>
  );
}
