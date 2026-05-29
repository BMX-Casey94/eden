"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data/listings";
import { asset } from "@/lib/assets";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-eden-cream/95 shadow-md backdrop-blur-md"
          : "bg-eden-cream/70 backdrop-blur-sm"
      }`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8"
        aria-label="Primary"
      >
        {/* Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-2.5 transition-transform hover:scale-[1.02]"
          aria-label="Eden and Friends — home"
        >
          <Image
            src={asset("/images/logo-emblem.png")}
            alt=""
            width={52}
            height={52}
            priority
            unoptimized
            className="h-11 w-11 object-contain sm:h-12 sm:w-12"
          />
          <span className="flex flex-col leading-none">
            <span className="font-script text-2xl text-eden-green-deep sm:text-3xl">
              Eden
            </span>
            <span className="font-script -mt-1 text-base text-eden-terracotta sm:text-lg">
              and Friends
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="font-body text-[0.95rem] font-semibold text-eden-brown transition-colors hover:text-eden-green-deep"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/join"
            className="hidden rounded-full bg-eden-green px-6 py-2.5 font-body text-sm font-bold text-white shadow-sm transition-all hover:bg-eden-green-deep hover:shadow-md sm:inline-block"
          >
            Join Now
          </Link>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-lg p-2 text-eden-green-deep transition-colors hover:bg-eden-green-pale lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        className={`lg:hidden ${open ? "block" : "hidden"}`}
      >
        {/* Backdrop */}
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className="fixed inset-0 top-[var(--header-h,68px)] z-40 bg-black/30 backdrop-blur-sm"
        />
        <div className="relative z-50 border-t border-eden-cream-dark bg-eden-cream shadow-lg">
          <ul className="flex flex-col px-4 py-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 font-body text-base font-semibold text-eden-brown transition-colors hover:bg-eden-green-pale hover:text-eden-green-deep"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 px-1 pb-2">
              <Link
                href="/join"
                onClick={() => setOpen(false)}
                className="block rounded-full bg-eden-green px-6 py-3 text-center font-body text-sm font-bold text-white shadow-sm transition-colors hover:bg-eden-green-deep"
              >
                Join Now
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
