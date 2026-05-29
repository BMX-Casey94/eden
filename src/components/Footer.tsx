import Image from "next/image";
import Link from "next/link";
import { navLinks } from "@/data/listings";
import { asset } from "@/lib/assets";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-eden-cream-dark bg-eden-green-deep text-eden-cream">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="max-w-sm">
            <Link href="/" className="flex items-center gap-2.5" aria-label="Eden and Friends — home">
              <Image
                src={asset("/images/logo-emblem.png")}
                alt=""
                width={48}
                height={48}
                unoptimized
                className="h-12 w-12 object-contain"
              />
              <span className="flex flex-col leading-none">
                <span className="font-script text-2xl text-white">Eden</span>
                <span className="font-script -mt-1 text-base text-eden-green-light">
                  and Friends
                </span>
              </span>
            </Link>
            <p className="font-body mt-4 text-sm text-eden-cream/80">
              The Like-Minded Business Directory. Connecting conscious businesses
              and customers across the UK.
            </p>
          </div>

          {/* Navigate */}
          <nav aria-label="Footer">
            <h2 className="font-display text-sm font-bold uppercase tracking-wide text-eden-green-light">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-eden-cream/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company">
            <h2 className="font-display text-sm font-bold uppercase tracking-wide text-eden-green-light">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5">
              {[
                { label: "Join Now", href: "/join" },
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms of Service", href: "/terms" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-eden-cream/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center">
          <p className="font-body text-xs text-eden-cream/70">
            &copy; {year} Eden and Friends. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
