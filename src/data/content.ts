export const project = {
  name: "Avira Heights",
  group: "Avira Group",
  location: "Banjara Hills, Hyderabad",
  address: "Road No. 12, Banjara Hills, Hyderabad 500034",
  phone: "+91 40 4000 8800",
  phoneHref: "+914040008800",
  email: "residences@aviraheights.in",
  rera: "P02400006789",
  possession: "December 2028",
  architect: "Studio Ostra",
  landscape: "Verdant Collective",
  interiors: "Atelier Norr",
};

export const navLinks = [
  { label: "Residences", href: "#residences", id: "residences" },
  { label: "Architecture", href: "#architecture", id: "architecture" },
  { label: "Amenities", href: "#amenities", id: "amenities" },
  { label: "Location", href: "#location", id: "location" },
  { label: "Gallery", href: "#gallery", id: "gallery" },
];

export const heroStats = [
  { value: "₹3.45 Cr", unit: "", label: "Starting price" },
  { value: "118", unit: "", label: "Private residences" },
  { value: "45,000", unit: "sq ft", label: "The Avira Club" },
  { value: "Dec 2028", unit: "", label: "Possession" },
];

export const marqueeItems = [
  "Now previewing",
  "118 private residences",
  "Banjara Hills · Hyderabad",
  "3 & 4 bedrooms",
  "Four homes per floor",
  "45,000 sq ft clubhouse",
  "Possession · Dec 2028",
];

export const philosophyStats = [
  { value: "72", suffix: "%", label: "Open, planted & breathing" },
  { value: "4", suffix: "", label: "Residences per floor" },
  { value: "12", suffix: "ft", label: "Floor-to-ceiling glass" },
  { value: "18", suffix: "yrs", label: "Of Avira craftsmanship" },
];

export type Residence = {
  id: string;
  name: string;
  type: "3 Bedroom" | "4 Bedroom" | "Penthouse";
  typeLabel: string;
  area: string;
  carpet: string;
  floors: string;
  price: string;
  image: string;
  blurb: string;
  features: string[];
  facing: string;
  tag?: string;
};

export const residences: Residence[] = [
  {
    id: "jade",
    name: "The Jade",
    type: "3 Bedroom",
    typeLabel: "3 bedroom residence",
    area: "2,410 sq. ft.",
    carpet: "1,842 sq. ft.",
    floors: "Levels 08 – 22",
    price: "₹3.45 Cr",
    image: "/images/living-room.jpg",
    blurb:
      "An east-facing corner home wrapped in glass, where the living room opens to a deep planted terrace and the morning arrives early.",
    features: ["Corner living room", "Deep planted deck", "Private family lounge", "Staff quarters"],
    facing: "East · Skyline",
    tag: "Signature",
  },
  {
    id: "arden",
    name: "The Arden",
    type: "3 Bedroom",
    typeLabel: "3 bedroom + study",
    area: "2,760 sq. ft.",
    carpet: "2,105 sq. ft.",
    floors: "Levels 24 – 32",
    price: "₹3.95 Cr",
    image: "/images/kitchen-dining.jpg",
    blurb:
      "Designed for slow mornings and long dinners. A generous show kitchen in travertine, a separate prep kitchen and a dining room that seats ten.",
    features: ["Show & prep kitchen", "Formal dining for 10", "Study alcove", "Dual lift lobby access"],
    facing: "North-East · Hills",
    tag: "New release",
  },
  {
    id: "onyx",
    name: "The Onyx",
    type: "4 Bedroom",
    typeLabel: "4 bedroom residence",
    area: "3,280 sq. ft.",
    carpet: "2,610 sq. ft.",
    floors: "Levels 26 – 36",
    price: "₹5.10 Cr",
    image: "/images/master-bedroom.jpg",
    blurb:
      "A four-bedroom residence with a private sunrise deck, a media room and a master suite that occupies an entire corner of the tower.",
    features: ["Entire-corner master suite", "Sunrise & sunset decks", "Media room", "Walk-in wardrobes"],
    facing: "East & West · Dual",
    tag: "Most enquired",
  },
  {
    id: "aurelia",
    name: "The Aurelia",
    type: "Penthouse",
    typeLabel: "Sky penthouse",
    area: "4,950 sq. ft.",
    carpet: "3,880 sq. ft.",
    floors: "Levels 38 – 40",
    price: "On request",
    image: "/images/ocean-balcony.jpg",
    blurb:
      "Three of three. A duplex in the sky with a private plunge pool, an outdoor dining terrace and a 360° view that belongs to no one else.",
    features: ["Private plunge pool", "Duplex terrace", "Dedicated lift lobby", "Bespoke interiors"],
    facing: "360° · Panoramic",
    tag: "Only 03",
  },
];

export const residenceFilters = ["All", "3 Bedroom", "4 Bedroom", "Penthouse"] as const;

export const principles = [
  {
    id: "light",
    no: "01",
    title: "Light as a material",
    body: "Every home is oriented to the east or west so that sunlight becomes part of the architecture — 12-foot glass, deep reveals and terrace shading that softens the afternoon.",
    image: "/images/living-room.jpg",
    meta: "Orientation · East & West",
  },
  {
    id: "nature",
    no: "02",
    title: "Built around nature",
    body: "2.8 acres, 190 mature trees and seven sky gardens. The tower is set back, porous and planted — so that at every level, you are never far from green.",
    image: "/images/tower-exterior.jpg",
    meta: "Landscape · 72% open",
  },
  {
    id: "craft",
    no: "03",
    title: "Quiet, honest craft",
    body: "Travertine, bronze, walnut and lime plaster. Materials chosen to age beautifully, detailed by hand, and specified by a design team that signs every residence.",
    image: "/images/facade-detail.jpg",
    meta: "Materials · Stone & Bronze",
  },
];

export type Amenity = {
  id: string;
  title: string;
  body: string;
  icon: string;
  image?: string;
  meta: string;
  span?: "wide" | "tall";
};

export const amenities: Amenity[] = [
  {
    id: "pool",
    title: "The Infinity Edge",
    body: "A 40-metre temperature-controlled pool that dissolves into the skyline, with cabanas, a sun deck and a swim-up lounge.",
    icon: "waves",
    image: "/images/rooftop-pool.jpg",
    meta: "Level 10 · Sunrise to stars",
    span: "wide",
  },
  {
    id: "club",
    title: "The Avira Club",
    body: "45,000 sq. ft. of residential clubhouse — double-height lounge, private dining room, library, and a concierge who knows your name.",
    icon: "armchair",
    image: "/images/clubhouse.jpg",
    meta: "45,000 sq. ft.",
    span: "wide",
  },
  {
    id: "wellness",
    title: "The Wellness House",
    body: "Spa, steam, sauna, cold plunge and a glass-walled yoga studio facing the treetops.",
    icon: "flower",
    meta: "Spa · Yoga",
  },
  {
    id: "studio",
    title: "Movement Studio",
    body: "Technogym-equipped strength and cardio floor with resident trainers and a recovery bar.",
    icon: "dumbbell",
    meta: "Fitness",
  },
  {
    id: "gardens",
    title: "Seven Sky Gardens",
    body: "Themed terraces on alternating levels — a fragrance garden, an edible garden and a quiet reading grove.",
    icon: "sprout",
    meta: "Landscape",
  },
  {
    id: "theatre",
    title: "The Private Theatre",
    body: "A 14-seat Dolby Atmos screening room, bookable for the evening, with a menu from the club kitchen.",
    icon: "clapperboard",
    meta: "Entertainment",
  },
  {
    id: "concierge",
    title: "Concierge & Care",
    body: "Valet parking, housekeeping, pet care and travel planning — attended to from a single, quiet phone number.",
    icon: "bell",
    meta: "Service",
  },
  {
    id: "children",
    title: "The Children's Atelier",
    body: "A creative studio, reading loft and shaded play lawn for the youngest residents of the tower.",
    icon: "palette",
    meta: "Family",
  },
];

export type Place = {
  id: string;
  name: string;
  category: string;
  distance: string;
  minutes: string;
  x: number;
  y: number;
  anchor?: boolean;
};

export const places: Place[] = [
  { id: "avira", name: "Avira Heights", category: "Your address", distance: "Road No. 12", minutes: "—", x: 50, y: 47, anchor: true },
  { id: "kbr", name: "KBR National Park", category: "Everyday", distance: "1.5 km", minutes: "6 min", x: 40, y: 63 },
  { id: "oakridge", name: "Oakridge International", category: "Education", distance: "1.2 km", minutes: "5 min", x: 30, y: 34 },
  { id: "jubilee", name: "Jubilee Hills", category: "Everyday", distance: "2.4 km", minutes: "9 min", x: 63, y: 33 },
  { id: "apollo", name: "Apollo Hospitals", category: "Health", distance: "3.1 km", minutes: "11 min", x: 74, y: 57 },
  { id: "inorbit", name: "Inorbit Mall", category: "Leisure", distance: "5.2 km", minutes: "17 min", x: 29, y: 73 },
  { id: "metro", name: "Jubilee Hills Metro", category: "Transit", distance: "0.9 km", minutes: "4 min", x: 57, y: 22 },
  { id: "hitec", name: "HITEC City", category: "Work", distance: "9.8 km", minutes: "26 min", x: 82, y: 25 },
  { id: "airport", name: "RG International Airport", category: "Transit", distance: "28 km", minutes: "42 min", x: 17, y: 88 },
];

export const placeCategories = ["All", "Everyday", "Education", "Health", "Transit", "Work", "Leisure"];

export type GalleryItem = {
  src: string;
  caption: string;
  tag: string;
  ratio: string;
};

export const gallery: GalleryItem[] = [
  {
    src: "/images/tower-exterior.jpg",
    caption: "The tower exterior at golden hour",
    tag: "The building",
    ratio: "aspect-[4/5] md:aspect-[3/4]",
  },
  {
    src: "/images/facade-detail.jpg",
    caption: "Facade geometry and material detail",
    tag: "Detail",
    ratio: "aspect-[4/5] md:aspect-[2/3] md:mt-16",
  },
  {
    src: "/images/hero.jpg",
    caption: "The south elevation at blue hour",
    tag: "The building",
    ratio: "aspect-[4/5] md:aspect-[3/4]",
  },
  {
    src: "/images/facade.jpg",
    caption: "Travertine, bronze and planting",
    tag: "Detail",
    ratio: "aspect-[4/5] md:aspect-[2/3] md:mt-16",
  },
  {
    src: "/images/living-room.jpg",
    caption: "The Jade · living room, dusk",
    tag: "Residence",
    ratio: "aspect-[4/3]",
  },
  {
    src: "/images/rooftop-pool.jpg",
    caption: "The infinity edge, level 10",
    tag: "Amenity",
    ratio: "aspect-[4/3]",
  },
  {
    src: "/images/master-bedroom.jpg",
    caption: "The Onyx · master suite",
    tag: "Residence",
    ratio: "aspect-[4/5] md:aspect-[3/4]",
  },
  {
    src: "/images/ocean-balcony.jpg",
    caption: "The Aurelia · private sky terrace",
    tag: "Residence",
    ratio: "aspect-[4/5] md:aspect-[2/3]",
  },
  {
    src: "/images/kitchen-dining.jpg",
    caption: "The Arden · kitchen & dining",
    tag: "Residence",
    ratio: "aspect-[4/3]",
  },
  {
    src: "/images/clubhouse.jpg",
    caption: "The Avira Club · resident lounge",
    tag: "Amenity",
    ratio: "aspect-[4/3]",
  },
];

export const milestones = [
  { value: "2.8", label: "Acres of estate" },
  { value: "118", label: "Private residences" },
  { value: "40", label: "Storeys" },
  { value: "72%", label: "Open & green" },
  { value: "4", label: "Homes per floor" },
  { value: "45,000", label: "Sq. ft. clubhouse" },
];

export const credentials = [
  "IGBC Gold pre-certified",
  `RERA ${project.rera}`,
  `Architecture by ${project.architect}`,
  `Landscape by ${project.landscape}`,
  "Possession December 2028",
];
