"use client";

import { useState } from "react";
import { BUSINESS, FULL_ADDRESS } from "@/lib/business";

// The Google Map iframe is deferred behind a click so it never blocks page
// load or drags down Lighthouse scores. Until loaded, we show a styled
// placeholder with a directions link.
export default function MapEmbed() {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <iframe
        title={`Map showing ${BUSINESS.name} at ${FULL_ADDRESS}`}
        src={`https://www.google.com/maps?q=${encodeURIComponent(
          `${BUSINESS.name} ${FULL_ADDRESS}`
        )}&output=embed`}
        className="h-80 w-full rounded-2xl border border-espresso/10"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    );
  }

  return (
    <div className="flex h-80 w-full flex-col items-center justify-center gap-4 rounded-2xl border border-espresso/10 bg-limestone px-6 text-center">
      <p className="text-sm text-walnut">{FULL_ADDRESS}</p>
      <button
        type="button"
        onClick={() => setLoaded(true)}
        className="rounded-full bg-espresso px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-gold-ink"
      >
        Load interactive map
      </button>
      <a
        href={BUSINESS.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm font-semibold text-gold-ink underline-offset-4 hover:underline"
      >
        Open in Google Maps
      </a>
    </div>
  );
}
