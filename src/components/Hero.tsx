import Image from "next/image";
import SearchBar from "./SearchBar";

export default function Hero() {
  return (
    <section
      className="relative isolate z-20 overflow-x-clip pb-16 sm:pb-24 lg:pb-32"
      aria-labelledby="hero-heading"
    >
      {/* Background image */}
      <Image
        src="/images/hero.png"
        alt="Golden sunrise over a tranquil mountain lake surrounded by wildflowers"
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-center"
      />
      {/* Readability scrim — keeps text AA-contrast over imagery */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/45 via-black/25 to-black/45"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex min-h-[clamp(34rem,82vh,52rem)] max-w-4xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:py-28">
        <p className="font-script text-3xl text-white drop-shadow-md sm:text-4xl lg:text-5xl">
          Welcome to
        </p>
        <h1
          id="hero-heading"
          className="font-display mt-1 text-4xl font-extrabold uppercase tracking-wide text-white drop-shadow-lg sm:text-6xl lg:text-7xl"
        >
          Eden and Friends
        </h1>
        <p className="font-body mt-4 max-w-xl text-base text-white/95 drop-shadow-md sm:text-lg lg:text-xl">
          The Like-Minded Business Directory.
        </p>

        {/* Search panel */}
        <div className="mt-9 w-full max-w-3xl">
          <SearchBar />
        </div>
      </div>

      {/* Curved bottom edge — cream-filled wave that meets the body below */}
      <svg
        className="absolute inset-x-0 bottom-0 z-0 h-16 w-full sm:h-24 lg:h-32"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M0,38 C 480,96 960,96 1440,38 L1440,120 L0,120 Z"
          fill="var(--color-eden-cream)"
        />
      </svg>

    </section>
  );
}
