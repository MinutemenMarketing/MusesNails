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
    <section aria-label="Book an appointment" className="bg-espresso">
      <Reveal className="mx-auto max-w-6xl px-5 py-16 text-center md:px-8 md:py-24">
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
            className="w-full rounded-full bg-ivory px-8 py-3.5 text-sm font-semibold text-espresso transition-colors hover:bg-gold-pale sm:w-auto"
          >
            Request an appointment
          </Link>
          <a
            href={BUSINESS.telHref}
            className="w-full rounded-full border border-ivory/40 px-8 py-3.5 text-sm font-semibold text-ivory transition-colors hover:border-ivory sm:w-auto"
          >
            Call {BUSINESS.phoneDisplay}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
