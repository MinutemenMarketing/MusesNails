import type { Metadata } from "next";
import BookingForm from "@/components/BookingForm";
import ContactBlock from "@/components/ContactBlock";
import MapEmbed from "@/components/MapEmbed";
import Reveal from "@/components/Reveal";
import { BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
  title: "Book an Appointment · Contact & Directions",
  description:
    "Book at Muses Nails in Saint James, NY. Call or text (631) 686-5512, or send an appointment request with your preferred day, time, and technician.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Book an Appointment · Muses Nails, Saint James NY",
    description:
      "Call, text, or request an appointment online. 437 N Country Rd, Unit E, Saint James, NY.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-16 pt-12 md:px-8 md:pt-20">
        <p className="eyebrow">Book &amp; visit</p>
        <h1 className="mt-4 max-w-2xl font-display text-4xl leading-[1.1] text-espresso md:text-5xl">
          The fastest way in is a{" "}
          <span className="italic text-gold-ink">phone call.</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-walnut">
          Call or text for a time, often the same day. Or send the request
          below and we will call you back.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={BUSINESS.telHref}
            className="rounded-full bg-espresso px-8 py-4 text-center text-sm font-semibold text-ivory transition-colors hover:bg-gold-ink"
          >
            Call {BUSINESS.phoneDisplay}
          </a>
          <a
            href={BUSINESS.smsHref}
            className="rounded-full border border-espresso px-8 py-4 text-center text-sm font-semibold text-espresso transition-colors hover:border-gold-ink hover:text-gold-ink"
          >
            Text us instead
          </a>
        </div>
      </section>

      {/* Appointment request ------------------------------------------------- */}
      <section
        id="book"
        aria-labelledby="book-heading"
        className="scroll-mt-24 bg-parchment py-16 md:py-24"
      >
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[4fr_8fr] md:gap-16 md:px-8">
          <Reveal>
            <h2 id="book-heading" className="font-display text-3xl text-espresso md:text-4xl">
              Request an appointment
            </h2>
            <span className="hairline mt-6 w-14" aria-hidden="true" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-walnut md:text-base">
              We call back to confirm every request. Group and event bookings
              go in the notes.
            </p>
          </Reveal>
          <Reveal>
            <BookingForm />
          </Reveal>
        </div>
      </section>

      {/* Location ------------------------------------------------------------- */}
      <section aria-labelledby="location-heading" className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <p className="eyebrow">Directions</p>
            <h2
              id="location-heading"
              className="mt-3 font-display text-3xl text-espresso md:text-4xl"
            >
              Find the studio
            </h2>
          </Reveal>
          <div className="mt-10 grid items-start gap-10 md:grid-cols-2">
            <Reveal>
              <ContactBlock />
              <p className="mt-8 text-sm leading-relaxed text-walnut">
                Gift cards at the front desk, any amount, no expiration.
              </p>
            </Reveal>
            <Reveal>
              <MapEmbed />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
