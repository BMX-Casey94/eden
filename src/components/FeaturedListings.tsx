import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredListings } from "@/data/listings";
import ListingCard from "./ListingCard";

export default function FeaturedListings() {
  return (
    <section
      className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16"
      aria-labelledby="featured-heading"
    >
      <h2
        id="featured-heading"
        className="font-script text-center text-4xl text-eden-green-deep sm:text-5xl"
      >
        Featured Listings
      </h2>
      <p className="font-body mx-auto mt-3 max-w-xl text-center text-eden-brown-light">
        Discover trusted, values-driven businesses from across our conscious community.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featuredListings.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <Link
          href="/listings"
          className="font-body inline-flex items-center gap-2 rounded-full bg-eden-green px-9 py-4 text-base font-bold text-white shadow-md transition-all hover:bg-eden-green-deep hover:shadow-lg active:scale-[0.98]"
        >
          Browse All Listings
          <ArrowRight size={20} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
