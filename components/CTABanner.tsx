import Link from "next/link";
import { BUSINESS } from "@/lib/business";
import Reveal from "@/components/Reveal";

// Closing call-to-action used at the bottom of every page.
export default function CTABanner({
  heading = "Book your next set.",
  body = "Call, text, or send a request. We confirm by phone.",
}: {
  heading?: string;
  body?: string;
}) {
  return (
    <section
      aria-label="Book an appointment"
      className="relative overflow-hidden bg-espresso"
    >
      {/* Soft pool of light behind the heading so the panel reads as lit
          rather than as a flat block of colour. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(60% 70% at 50% 0%, rgba(111,163,199,0.22) 0%, rgba(34,48,62,0) 70%)",
        }}
      />
      <Reveal className="relative mx-auto max-w-6xl px-5 py-16 text-center md:px-8 md:py-24">
        <span className="hairline mx-auto mb-8 w-16" aria-hidden="true" />
        <h2 className="font-display text-3xl text-ivory md:text-5xl">
          {heading}
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ivory/80 md:text-base">
          {body}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/contact#book"
            className="btn group w-full rounded-full bg-ivory px-8 py-3.5 text-sm font-semibold text-espresso hover:bg-gold-pale sm:w-auto"
          >
            Request an appointment
            <span
              aria-hidden="true"
              className="ml-2 inline-block [transition:transform_0.5s_var(--ease-out-expo)] group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
          <a
            href={BUSINESS.telHref}
            className="btn w-full rounded-full border border-ivory/40 px-8 py-3.5 text-sm font-semibold text-ivory hover:border-ivory hover:bg-ivory/5 sm:w-auto"
          >
            Call {BUSINESS.phoneDisplay}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
