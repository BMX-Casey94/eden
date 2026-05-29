import type { Metadata } from "next";
import { Pacifico, Poppins, Nunito } from "next/font/google";
import "./globals.css";

/* ─── Fonts ──────────────────────────────────────────────────────────────── */
const pacifico = Pacifico({
  weight: "400",
  variable: "--font-pacifico",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  weight: ["600", "700", "800", "900"],
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
});

const nunito = Nunito({
  weight: ["400", "500", "600", "700"],
  variable: "--font-nunito",
  subsets: ["latin"],
  display: "swap",
});

/* ─── Metadata ───────────────────────────────────────────────────────────── */
export const metadata: Metadata = {
  title: "Eden and Friends — The Like-Minded Business Directory",
  description:
    "Connect with 100% like-minded individuals and grow your business in a conscious community. Find holistic, ethical, and values-driven businesses near you.",
  keywords: ["business directory", "holistic", "ethical", "conscious community", "like-minded businesses", "UK"],
  openGraph: {
    title: "Eden and Friends — The Like-Minded Business Directory",
    description: "Connect with 100% like-minded individuals and grow your business in a conscious community.",
    type: "website",
    locale: "en_GB",
  },
  metadataBase: new URL("https://edenandfriends.co.uk"),
};

/* ─── Root Layout ────────────────────────────────────────────────────────── */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${pacifico.variable} ${poppins.variable} ${nunito.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
