"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BUSINESS } from "@/lib/business";
import type { Logo } from "@/lib/logo";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export default function Header({ logo }: { logo: Logo | null }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close the mobile menu on navigation.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // The bar sits borderless over the hero and only earns its rule and blur
  // once content is passing underneath it.
  useEffect(() => {
    // Set state straight from the passive listener. React bails out of the
    // re-render when the boolean is unchanged, so this is cheaper than an
    // rAF guard, which can latch and go stale if frames are paused (hidden
    // tab, reduced power mode).
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled
          ? "border-b border-espresso/10 bg-ivory/80 backdrop-blur-md"
          : "border-b border-transparent bg-ivory"
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-5 transition-[height] duration-500 md:px-8 ${
          scrolled ? "h-16 md:h-[4.5rem]" : "h-16 md:h-20"
        }`}
      >
        {/* Brand: logo mark plus wordmark, top-left. The mark appears as soon
            as public/images/logo.* exists; until then the wordmark stands
            alone. */}
        <Link
          href="/"
          aria-label={`${BUSINESS.name} — home`}
          className="group flex items-center gap-3"
        >
          {logo && (
            <Image
              src={logo.src}
              alt=""
              width={logo.width}
              height={logo.height}
              priority
              className={`w-auto object-contain [transition:height_0.5s_var(--ease-out-expo)] ${
                scrolled ? "h-9 md:h-10" : "h-10 md:h-12"
              }`}
            />
          )}
          <span className="font-display text-xl tracking-wide text-espresso md:text-2xl">
            Muses <span className="italic text-gold-ink">Nails</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`nav-link relative text-sm transition-colors duration-300 hover:text-gold-ink ${
                  active
                    ? "font-semibold text-gold-ink"
                    : "font-medium text-espresso"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/contact#book"
            className="btn rounded-full bg-espresso px-5 py-2.5 text-sm font-semibold text-ivory hover:bg-gold-ink"
          >
            Book Now
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-11 w-11 items-center justify-center md:hidden"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 22 22"
            fill="none"
            aria-hidden="true"
          >
            {open ? (
              <path
                d="M4 4l14 14M18 4L4 18"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M2 6h18M2 11h18M2 16h18"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="border-t border-espresso/10 bg-ivory px-5 pb-6 pt-2 md:hidden"
        >
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`block py-3 text-base ${
                    pathname === item.href
                      ? "font-semibold text-gold-ink"
                      : "font-medium text-espresso"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex gap-3">
            <Link
              href="/contact#book"
              className="flex-1 rounded-full bg-espresso px-5 py-3 text-center text-sm font-semibold text-ivory"
            >
              Book Now
            </Link>
            <a
              href={BUSINESS.telHref}
              className="flex-1 rounded-full border border-espresso px-5 py-3 text-center text-sm font-semibold text-espresso"
            >
              Call {BUSINESS.phoneDisplay}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
