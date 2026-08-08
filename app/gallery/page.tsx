import type { Metadata } from "next";
import CTABanner from "@/components/CTABanner";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Nail Art Gallery · Gel-X, Dip & Custom Sets",
  description:
    "Recent work from Muses Nails in Saint James, NY: Gel-X extensions, dip powder sets, hand-painted nail art, and spa pedicures. Bring a screenshot, leave with the set.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Nail Art Gallery · Muses Nails, Saint James NY",
    description:
      "Gel-X, dip powder, and hand-painted custom nail art from our Saint James studio.",
    url: "/gallery",
  },
};

export default function GalleryPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-16 pt-12 md:px-8 md:pt-20">
        <p className="eyebrow">The gallery</p>
        <h1 className="mt-4 max-w-2xl font-display text-4xl leading-[1.1] text-espresso md:text-5xl">
          Recent sets, <span className="italic text-gold-ink">all made here.</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-walnut">
          Save anything you like and show your technician.
        </p>
        <div className="mt-12">
          <GalleryGrid />
        </div>
      </section>

      <CTABanner
        heading="Saw something you want?"
        body="Text it to us and we will tell you what it takes."
      />
    </>
  );
}
