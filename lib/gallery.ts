// Gallery pieces. Category ids drive the filter buttons.
//
// TODO (images): every image below is placeholder stock, chosen to match its
// caption as closely as stock allows. Replace each file in
// /public/images/gallery with real Muses Nails work photographed in studio,
// then rewrite the caption and alt text to describe the actual set.

export const GALLERY_CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "gel-x", label: "Gel-X" },
  { id: "dip", label: "Dip" },
  { id: "nail-art", label: "Nail Art" },
  { id: "pedicures", label: "Pedicures" },
] as const;

export type GalleryCategoryId = (typeof GALLERY_CATEGORIES)[number]["id"];

export type GalleryItem = {
  src: string;
  alt: string;
  category: Exclude<GalleryCategoryId, "all">;
  caption: string;
  tall?: boolean;
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: "/images/gallery/g1.jpg",
    alt: "Square-oval set in lavender, white, and silver glitter",
    category: "gel-x",
    caption: "Lavender set, glitter accents",
    tall: true,
  },
  {
    src: "/images/gallery/g2.jpg",
    alt: "Almond red nails with hand-lettered white script reading love",
    category: "nail-art",
    caption: "Hand-lettered script on red",
  },
  {
    src: "/images/gallery/g3.jpg",
    alt: "Short natural nails in a sheer milky finish",
    category: "dip",
    caption: "Milky sheer, natural shape",
  },
  {
    src: "/images/gallery/g4.jpg",
    alt: "Rose quartz spa tools arranged on a white table",
    category: "pedicures",
    caption: "The spa tray",
    tall: true,
  },
  {
    src: "/images/gallery/g5.jpg",
    alt: "Rose pink manicure emerging from a pink milk bath",
    category: "gel-x",
    caption: "Rose set, studio shoot",
  },
  {
    src: "/images/gallery/g6.jpg",
    alt: "Technician painting a client's nails in deep plum",
    category: "nail-art",
    caption: "Detail work, in progress",
    tall: true,
  },
  {
    src: "/images/gallery/g7.jpg",
    alt: "Pink glitter top coat being applied to a fresh manicure",
    category: "dip",
    caption: "Glitter finish, top coat",
  },
  {
    src: "/images/gallery/g8.jpg",
    alt: "Short round nails in black and tortoiseshell",
    category: "nail-art",
    caption: "Espresso tortoise accents",
  },
  {
    src: "/images/gallery/g9.jpg",
    alt: "Client relaxing during a spa treatment with candles and flowers",
    category: "pedicures",
    caption: "Spa pedicure hour",
    tall: true,
  },
  {
    src: "/images/gallery/g10.jpg",
    alt: "Wall of nail polish bottles at the studio",
    category: "nail-art",
    caption: "The color wall",
  },
  {
    src: "/images/gallery/g11.jpg",
    alt: "Technician shaping a client's nails mid-appointment",
    category: "gel-x",
    caption: "Shaping a new set",
  },
];
