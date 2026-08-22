import type { Metadata } from "next";
import { Fraunces, Figtree } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyCallBar from "@/components/StickyCallBar";
import { BUSINESS, SITE_URL } from "@/lib/business";
import { getLogo } from "@/lib/logo";
import { nailSalonSchema } from "@/lib/schema";

// Resolved once at build time. Drives both the header mark and the favicon.
const logo = getLogo();

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Muses Nails · Nail Salon in Saint James, NY",
    template: "%s · Muses Nails, Saint James NY",
  },
  description:
    "Muses Nails is a clean, modern nail salon in Saint James, NY. Gel manicures, Gel-X, dip powder, spa pedicures, and custom nail art. Call (631) 686-5512.",
  openGraph: {
    type: "website",
    siteName: BUSINESS.name,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
  },
  // Falls back to Next's default icon handling until the logo file is added.
  ...(logo
    ? {
        icons: {
          icon: [{ url: logo.src, type: logo.type }],
          apple: [{ url: logo.src }],
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${figtree.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-espresso focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-ivory"
        >
          Skip to content
        </a>
        <Header logo={logo} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <StickyCallBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(nailSalonSchema()),
          }}
        />
      </body>
    </html>
  );
}
