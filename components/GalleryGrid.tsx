"use client";

import Image from "next/image";
import { useState } from "react";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategoryId,
} from "@/lib/gallery";

export default function GalleryGrid() {
  const [filter, setFilter] = useState<GalleryCategoryId>("all");

  const items =
    filter === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter gallery by service"
        className="flex flex-wrap gap-2"
      >
        {GALLERY_CATEGORIES.map((cat) => {
          const active = filter === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilter(cat.id)}
              aria-pressed={active}
              className={`min-h-11 rounded-full border px-5 text-sm font-medium transition-colors ${
                active
                  ? "border-espresso bg-espresso text-ivory"
                  : "border-espresso/25 bg-transparent text-espresso hover:border-gold-ink hover:text-gold-ink"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <ul className="mt-10 columns-2 gap-4 md:columns-3 md:gap-6 [&>li]:mb-4 md:[&>li]:mb-6">
        {items.map((item) => (
          <li key={item.src} className="break-inside-avoid">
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
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2 text-xs text-walnut">
                {item.caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      {items.length === 0 && (
        <p className="mt-10 text-sm text-walnut">
          Nothing in this category yet. Check back soon, or see all work above.
        </p>
      )}
    </div>
  );
}
