import Link from "next/link";
import { BUSINESS, FULL_ADDRESS, HOURS } from "@/lib/business";

export default function Footer() {
  return (
    <footer className="border-t border-espresso/10 bg-parchment pb-28 pt-14 md:pb-14">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <p className="font-display text-2xl text-espresso">
            Muses <span className="italic text-gold-ink">Nails</span>
          </p>
          <address className="mt-4 text-sm not-italic leading-relaxed text-walnut">
            {FULL_ADDRESS}
            <br />
            <a
              href={BUSINESS.telHref}
              className="font-semibold text-espresso underline-offset-4 hover:underline"
            >
              {BUSINESS.phoneDisplay}
            </a>
          </address>
          <div className="mt-5 flex gap-4">
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Muses Nails on Instagram"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-espresso/20 text-espresso transition-colors hover:border-gold-ink hover:text-gold-ink"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
              </svg>
            </a>
            <a
              href={BUSINESS.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Muses Nails on Facebook"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-espresso/20 text-espresso transition-colors hover:border-gold-ink hover:text-gold-ink"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M14 8.5V7a1.5 1.5 0 0 1 1.5-1.5H17V2.8h-2.6A4 4 0 0 0 10.4 6.8v1.7H8v3h2.4V21h3.6v-9.5h2.6l.4-3h-3Z"
                  fill="currentColor"
                />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <h2 className="eyebrow">Hours</h2>
          <dl className="mt-4 space-y-2 text-sm text-walnut">
            {HOURS.map((h) => (
              <div key={h.days} className="flex justify-between gap-4">
                <dt>{h.days}</dt>
                <dd className={h.closed ? "" : "text-espresso"}>{h.hours}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className="eyebrow">Visit</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/services" className="text-walnut hover:text-gold-ink">
                Services &amp; pricing
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="text-walnut hover:text-gold-ink">
                Our work
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-walnut hover:text-gold-ink">
                About the studio
              </Link>
            </li>
            <li>
              <Link href="/contact#book" className="text-walnut hover:text-gold-ink">
                Request an appointment
              </Link>
            </li>
            <li>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-walnut hover:text-gold-ink"
              >
                Directions
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl border-t border-espresso/10 px-5 pt-6 md:px-8">
        <p className="text-xs leading-relaxed text-walnut">
          {BUSINESS.serviceAreaLine}. Gift cards available in studio.
        </p>
        <p className="mt-2 text-xs text-walnut">
          © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
