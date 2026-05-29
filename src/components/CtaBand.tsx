import Link from "next/link";
import { Sprout } from "lucide-react";
import { asset } from "@/lib/assets";

export default function CtaBand() {
  return (
    <section
      className="relative overflow-x-clip border-y border-eden-cream-dark bg-eden-green-pale"
      aria-labelledby="cta-heading"
    >
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:py-20">
        <h2
          id="cta-heading"
          className="font-script text-4xl text-eden-green-deep sm:text-5xl"
        >
          Join Eden and Friends Today!
        </h2>
        <p className="font-body mx-auto mt-4 max-w-xl text-base text-eden-brown sm:text-lg">
          Connect with 100% like-minded individuals and grow your business in a
          conscious community.
        </p>
        <Link
          href="/join"
          className="font-body mt-8 inline-flex items-center gap-2 rounded-full bg-eden-green px-10 py-4 text-base font-bold text-white shadow-lg transition-all hover:bg-eden-green-deep hover:shadow-xl active:scale-[0.98]"
        >
          <Sprout size={20} aria-hidden="true" />
          Get Started Now!
        </Link>
      </div>

      {/* Corner florals sitting at the top corners, bleeding upward over the section above */}
      <div
        className="pointer-events-none absolute left-0 top-0 z-10 hidden sm:block"
        style={{ transform: "translate(-2.5rem, -80%)" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset("/images/hero-corner-flowers.png")}
          alt=""
          aria-hidden="true"
          className="block select-none drop-shadow-sm sm:w-[28rem] lg:w-[32rem] xl:w-[38rem]"
          style={{ transform: "rotate(-5deg)", transformOrigin: "bottom left" }}
        />
      </div>
      <div
        className="pointer-events-none absolute right-0 top-0 z-10 hidden sm:block"
        style={{ transform: "translate(2.5rem, -80%) scaleX(-1)" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset("/images/hero-corner-flowers.png")}
          alt=""
          aria-hidden="true"
          className="block select-none drop-shadow-sm sm:w-[28rem] lg:w-[32rem] xl:w-[38rem]"
          style={{ transform: "rotate(-5deg)", transformOrigin: "bottom left" }}
        />
      </div>
    </section>
  );
}
