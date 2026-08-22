"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategoryId,
} from "@/lib/gallery";

export default function GalleryGrid() {
  const [filter, setFilter] = useState<GalleryCategoryId>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const items =
    filter === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (delta: number) =>
      setOpenIndex((i) =>
        i === null ? i : (i + delta + items.length) % items.length
      ),
    [items.length]
  );

  // Keyboard control, scroll lock, and focus handling for the lightbox.
  useEffect(() => {
    if (openIndex === null) return;

    lastFocused.current = document.activeElement as HTMLElement;
    closeRef.current?.focus();

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      lastFocused.current?.focus();
    };
  }, [openIndex, close, step]);

  const active = openIndex === null ? null : items[openIndex];

  return (
    <div>
      <div
        role="group"
        aria-label="Filter gallery by service"
        className="flex flex-wrap gap-2"
      >
        {GALLERY_CATEGORIES.map((cat) => {
          const isActive = filter === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilter(cat.id)}
              aria-pressed={isActive}
              className={`btn min-h-11 rounded-full border px-5 text-sm font-medium ${
                isActive
                  ? "border-espresso bg-espresso text-ivory"
                  : "border-espresso/20 bg-transparent text-espresso hover:border-gold-ink hover:text-gold-ink"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Keyed on the filter so switching categories replays the stagger. */}
      <ul
        key={filter}
        className="mt-10 columns-2 gap-4 md:columns-3 md:gap-6 [&>li]:mb-4 md:[&>li]:mb-6"
      >
        {items.map((item, i) => (
          <li key={item.src} className="break-inside-avoid">
            <button
              type="button"
              onClick={() => setOpenIndex(i)}
              className="enter group block w-full text-left"
              style={{ "--d": `${i * 45}ms` } as React.CSSProperties}
            >
              <figure>
                <div
                  className={`relative overflow-hidden rounded-lg bg-limestone ${
                    item.tall ? "aspect-[3/4]" : "aspect-square"
                  }`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 45vw, 30vw"
                    className="tone object-cover group-hover:scale-[1.04]"
                  />
                  {/* Caption panel slides up from the bottom edge on hover. */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-espresso/85 to-transparent p-4 pt-10 opacity-0 [transition:transform_0.6s_var(--ease-out-expo),opacity_0.6s_var(--ease-out-expo)] group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="text-xs font-semibold uppercase tracking-eyebrow text-ivory">
                      View
                    </span>
                  </div>
                </div>
                <figcaption className="mt-2 text-xs text-walnut">
                  {item.caption}
                </figcaption>
              </figure>
            </button>
          </li>
        ))}
      </ul>

      {items.length === 0 && (
        <p className="mt-10 text-sm text-walnut">
          Nothing in this category yet. Choose all work to see everything.
        </p>
      )}

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${active.caption}. Image ${(openIndex ?? 0) + 1} of ${items.length}.`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/92 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="Close image"
            className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full text-ivory transition-colors duration-300 hover:bg-ivory/10"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M3 3l14 14M17 3L3 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                aria-label="Previous image"
                className="absolute left-2 z-10 flex h-12 w-12 items-center justify-center rounded-full text-ivory transition-colors duration-300 hover:bg-ivory/10 md:left-6"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                aria-label="Next image"
                className="absolute right-2 z-10 flex h-12 w-12 items-center justify-center rounded-full text-ivory transition-colors duration-300 hover:bg-ivory/10 md:right-6"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </>
          )}

          <figure
            className="frame-in max-h-full w-full max-w-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative mx-auto aspect-[4/5] max-h-[76vh] w-auto">
              <Image
                key={active.src}
                src={active.src}
                alt={active.alt}
                fill
                sizes="(max-width: 768px) 92vw, 768px"
                className="rounded-lg object-contain"
              />
            </div>
            <figcaption className="mt-4 text-center text-sm text-ivory/80">
              {active.caption}
              <span className="ml-3 text-ivory/50">
                {(openIndex ?? 0) + 1} / {items.length}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
