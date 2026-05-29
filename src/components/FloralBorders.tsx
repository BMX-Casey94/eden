/**
 * Decorative floral side borders framing the cream body sections.
 * Purely cosmetic: hidden from assistive tech and non-interactive.
 *
 * Uses <img> elements (not background-image) so the images render at their
 * natural height and overflow downward into the CTA/footer sections freely.
 * The parent's overflow-x-clip prevents any horizontal scrollbar without
 * restricting vertical bleed.
 */
import { asset } from "@/lib/assets";

export default function FloralBorders() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 hidden lg:block"
      aria-hidden="true"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset("/images/floral-left.png")}
        alt=""
        className="absolute left-0 top-0 w-52 object-left object-top xl:w-64"
        style={{ height: "auto" }}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset("/images/floral-right.png")}
        alt=""
        className="absolute right-0 top-0 w-52 object-right object-top xl:w-64"
        style={{ height: "auto" }}
      />
    </div>
  );
}
