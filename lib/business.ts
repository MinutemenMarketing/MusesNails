// Single source of truth for NAP (name, address, phone) and business facts.
// Footer, Contact page, and JSON-LD all read from here so the listing data
// never drifts out of sync with Google Business Profile.

export const BUSINESS = {
  name: "Muses Nails",
  street: "437 N Country Rd, Unit E",
  city: "Saint James",
  state: "NY",
  zip: "11780",
  phoneDisplay: "(631) 686-5512",
  phoneE164: "+16316865512",
  // TODO: confirm with salon whether the business line accepts texts.
  smsHref: "sms:+16316865512",
  telHref: "tel:+16316865512",
  instagramHandle: "@musesnailspa",
  instagramUrl: "https://www.instagram.com/musesnailspa",
  // TODO: verify exact Facebook page URL (page name is "Muses nails&spa").
  facebookUrl: "https://www.facebook.com/musesnailspa",
  // TODO: verify coordinates against the salon's Google Business Profile pin.
  geo: { lat: 40.8879, lng: -73.1554 },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Muses+Nails+437+N+Country+Rd+Unit+E+Saint+James+NY+11780",
  // The brief's original line listed Saint James twice (once as "St. James").
  // Deduped here; both spellings still appear across the site's page copy and
  // metadata for search.
  serviceAreaLine:
    "Serving Saint James, Smithtown, Stony Brook & Nesconset, NY",
  priceRange: "$$",
} as const;

export const FULL_ADDRESS = `${BUSINESS.street}, ${BUSINESS.city}, ${BUSINESS.state} ${BUSINESS.zip}`;

export const HOURS = [
  { days: "Monday", hours: "Closed", closed: true },
  { days: "Tuesday – Saturday", hours: "10:00 AM – 7:00 PM", closed: false },
  { days: "Sunday", hours: "10:00 AM – 6:00 PM", closed: false },
] as const;

// Schema.org OpeningHoursSpecification source data.
export const SCHEMA_HOURS = [
  {
    dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "10:00",
    closes: "19:00",
  },
  { dayOfWeek: ["Sunday"], opens: "10:00", closes: "18:00" },
] as const;

// TODO: replace with the salon's real technician roster (names, specialties,
// headshots) before launch. These are placeholders so the booking form and
// About page demonstrate the named-technician pattern.
export const TEAM = [
  {
    name: "Mia",
    role: "Senior nail artist",
    specialty: "Gel-X and hand-painted art",
    image: "/images/team/tech-1.jpg",
  },
  {
    name: "Grace",
    role: "Nail technician",
    specialty: "Dip powder and natural-nail care",
    image: "/images/team/tech-2.jpg",
  },
  {
    name: "Lena",
    role: "Nail technician",
    specialty: "Spa pedicures and French finishes",
    image: "/images/team/tech-3.jpg",
  },
] as const;

// Appointment requests go to the site owner's inbox via FormSubmit (same
// setup as the Ray Nail Spa site). FormSubmit sends a one-time activation
// email to this address on the very first submission; click the link in it
// once and every later request arrives automatically.
//
// TODO: when the salon takes over, swap this address for theirs. They will
// get their own activation email on the next submission.
export const FORM_INBOX = "nmmedina08@icloud.com";
export const FORM_ENDPOINT = `https://formsubmit.co/ajax/${FORM_INBOX}`;

// TODO: replace with the purchased production domain before launch.
export const SITE_URL = "https://www.musesnailsny.com";
