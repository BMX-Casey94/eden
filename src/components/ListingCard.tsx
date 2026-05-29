import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { FeaturedListing } from "@/data/listings";

export default function ListingCard({ listing }: { listing: FeaturedListing }) {
  return (
    <Link
      href={listing.href}
      className="group flex flex-col overflow-hidden rounded-2xl border border-eden-cream-dark bg-eden-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl focus-visible:-translate-y-1"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={listing.image}
          alt={listing.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 font-body text-xs font-semibold text-eden-green-deep shadow-sm backdrop-blur-sm">
          {listing.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-base font-bold text-eden-green-deep">
          {listing.name}
        </h3>
        <p className="font-body mt-0.5 text-xs font-semibold uppercase tracking-wide text-eden-terracotta">
          {listing.tagline}
        </p>
        <p className="font-body mt-2 flex-1 text-sm leading-relaxed text-eden-brown-light">
          {listing.description}
        </p>
        <span className="font-body mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-eden-green transition-colors group-hover:text-eden-green-deep">
          View Listing
          <ArrowRight
            size={16}
            className="transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
