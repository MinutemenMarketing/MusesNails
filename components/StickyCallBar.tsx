import Link from "next/link";
import { BUSINESS } from "@/lib/business";

// Mobile-only sticky action bar: Call, Text, Book.
// The footer reserves bottom padding on mobile so content never hides under it.
export default function StickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-espresso/10 bg-ivory/95 px-4 pb-[max(env(safe-area-inset-bottom),0.75rem)] pt-3 backdrop-blur-sm md:hidden">
      <div className="flex gap-2">
        <a
          href={BUSINESS.telHref}
          className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-espresso text-sm font-semibold text-ivory"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M5 4h4l1.5 4.5L8 10a12 12 0 0 0 6 6l1.5-2.5L20 15v4a1.6 1.6 0 0 1-1.8 1.6A16.5 16.5 0 0 1 3.4 5.8 1.6 1.6 0 0 1 5 4Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
          Call
        </a>
        <a
          href={BUSINESS.smsHref}
          className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-espresso text-sm font-semibold text-espresso"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-5 4V6Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
          Text
        </a>
        <Link
          href="/contact#book"
          className="flex h-12 flex-1 items-center justify-center rounded-full border border-gold-ink bg-gold-ink/10 text-sm font-semibold text-gold-ink"
        >
          Book
        </Link>
      </div>
    </div>
  );
}
