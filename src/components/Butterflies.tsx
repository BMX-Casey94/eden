"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { asset } from "@/lib/assets";

/**
 * Two decorative butterflies that drift left-to-right across the page as the
 * user scrolls (scroll-linked parallax) while their wings flutter via a CSS
 * animation. Purely cosmetic, non-interactive, and fully disabled for users
 * who prefer reduced motion.
 */
export default function Butterflies() {
  const ref1 = useRef<HTMLDivElement>(null);
  const ref2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    let raf = 0;

    const clamp = (n: number) => Math.min(1, Math.max(0, n));

    const update = () => {
      raf = 0;
      const max = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const p = clamp(window.scrollY / max);
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      // Butterfly 1 — upper lane, gentle wave, full-page traverse.
      const x1 = -0.1 * vw + p * (vw * 1.2);
      const y1 = vh * 0.16 + Math.sin(p * Math.PI * 3) * vh * 0.13;
      const r1 = Math.sin(p * Math.PI * 6) * 14;
      if (ref1.current) {
        ref1.current.style.transform = `translate3d(${x1}px, ${y1}px, 0) rotate(${r1}deg)`;
      }

      // Butterfly 2 — starts a little later, lower lane, opposite phase.
      const p2 = clamp((p - 0.1) / 0.9);
      const x2 = -0.08 * vw + p2 * (vw * 1.16);
      const y2 = vh * 0.55 - Math.sin(p2 * Math.PI * 2.4) * vh * 0.18;
      const r2 = Math.cos(p2 * Math.PI * 5) * 11;
      if (ref2.current) {
        ref2.current.style.transform = `translate3d(${x2}px, ${y2}px, 0) rotate(${r2}deg)`;
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
      aria-hidden="true"
    >
      <div ref={ref1} className="absolute left-0 top-0 will-change-transform">
        <Image
          src={asset("/images/butterfly-1.png")}
          alt=""
          width={140}
          height={93}
          unoptimized
          className="animate-flutter h-auto w-11 select-none drop-shadow-md sm:w-16"
        />
      </div>
      <div ref={ref2} className="absolute left-0 top-0 will-change-transform">
        <Image
          src={asset("/images/butterfly-2.png")}
          alt=""
          width={140}
          height={93}
          unoptimized
          className="animate-flutter-slow h-auto w-9 select-none drop-shadow-md sm:w-14"
        />
      </div>
    </div>
  );
}
