// Service menu data. Grouped the way the Services page renders it.
//
// Copy style: short. Descriptions state what you get, nothing else.
//
// TODO (pricing): every price below is a realistic Long Island placeholder,
// NOT confirmed by Muses Nails. Walk through this file with the salon and
// replace each figure before launch. The README carries the same checklist.

export type ServiceItem = {
  name: string;
  description?: string;
  price: string;
};

export type ServiceCategory = {
  id: string;
  title: string;
  intro: string;
  items: ServiceItem[];
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "manicures",
    title: "Manicures",
    intro: "Fresh implements, cuticle work, shaping. Then you pick the finish.",
    items: [
      {
        name: "Classic Manicure",
        description: "Shape, cuticle care, buff, regular polish.",
        price: "$25",
      },
      {
        name: "Gel Manicure",
        description: "Two to three weeks of shine.",
        price: "$45",
      },
      {
        name: "French Gel Manicure",
        description: "Smile line drawn freehand.",
        price: "$55",
      },
      {
        name: "Gel Removal",
        description: "Soaked off, not drilled. Free with a new set.",
        price: "$15",
      },
    ],
  },
  {
    id: "pedicures",
    title: "Pedicures",
    intro: "Fresh basin liner for every client.",
    items: [
      {
        name: "Classic Pedicure",
        description: "Soak, nail and cuticle care, light massage, polish.",
        price: "$35",
      },
      {
        name: "Spa Pedicure",
        description: "Jasmine soak, callus treatment, long leg massage, polish.",
        price: "$55",
      },
      {
        name: "Gel Spa Pedicure",
        description: "Spa pedicure finished in gel.",
        price: "$65",
      },
    ],
  },
  {
    id: "enhancements",
    title: "Enhancements & Nail Art",
    intro: "Bring a screenshot. We will tell you what holds up and how long it takes.",
    items: [
      {
        name: "Gel-X Full Set",
        description: "Soft gel extensions. Light on the natural nail.",
        price: "$75",
      },
      {
        name: "Dip Powder Set",
        description: "Durable color, no UV curing.",
        price: "$55",
      },
      {
        name: "Acrylic Full Set",
        description: "Sculpted to the length and shape you want.",
        price: "$65",
      },
      {
        name: "Acrylic Fill",
        description: "Rebalance for an existing set.",
        price: "$45",
      },
      {
        name: "Nail Art",
        description: "One accent nail or a full set. Priced once we see your reference.",
        price: "from $5 per nail",
      },
      {
        name: "Soak-Off Removal",
        description: "Gel-X, dip, and acrylic. No drilling.",
        price: "$20",
      },
    ],
  },
  {
    id: "waxing",
    title: "Waxing",
    intro: "Add to any appointment or book on its own.",
    items: [
      { name: "Eyebrow", price: "$12" },
      { name: "Lip", price: "$8" },
      { name: "Chin", price: "$10" },
      { name: "Full Face", price: "$35" },
    ],
  },
];

// The four services previewed on the home page.
export const FEATURED_SERVICES = [
  {
    title: "Gel Manicure",
    description: "Two to three weeks of shine.",
    image: "/images/services/gel-manicure.jpg",
    alt: "Freshly finished gel manicure in a soft neutral shade",
    href: "/services#manicures",
  },
  {
    title: "Gel-X Extensions",
    description: "Soft gel extensions, shaped to your hands.",
    image: "/images/services/gel-x.jpg",
    alt: "Almond-shaped Gel-X nail extensions with a glossy finish",
    href: "/services#enhancements",
  },
  {
    title: "Spa Pedicure",
    description: "Jasmine soak, callus treatment, leg massage.",
    image: "/images/services/spa-pedicure.jpg",
    alt: "Client relaxing during a spa treatment with flowers and candles",
    href: "/services#pedicures",
  },
  {
    title: "Custom Nail Art",
    description: "Hand-painted from your screenshot.",
    image: "/images/services/nail-art.jpg",
    alt: "Close-up of hand-painted custom nail art",
    href: "/services#enhancements",
  },
] as const;

export const FAQS = [
  {
    question: "Do you take walk-ins?",
    answer:
      "Yes, when a chair is open. Book ahead for Friday through Sunday. Call or text (631) 686-5512 and we will tell you which to do.",
  },
  {
    question: "How long does a Gel-X set last?",
    answer:
      "Three to four weeks. We soak it off at the end instead of drilling.",
  },
  {
    question: "How do you keep tools clean?",
    answer:
      "We sterilize metal implements between clients. Files, buffers, and pedicure liners are used once. Ask us to show you.",
  },
  {
    question: "Can I bring a photo of nails I want?",
    answer:
      "Yes. We will tell you what works on your nail shape and quote the design before starting.",
  },
  {
    question: "Do you sell gift cards?",
    answer: "Yes, any amount, at the front desk.",
  },
  {
    question: "How do I book?",
    answer:
      "Call or text (631) 686-5512, or send a request from our contact page. We confirm every request by phone.",
  },
] as const;
