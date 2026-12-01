export const SITE = {
  name: "HAMI ESTUDIO",
  tagline: "TIMELESS BY DESIGN",
  /** Change to your real domain (also update public/sitemap.xml and robots.txt) */
  url: "https://hamiestudio.site",
  email: "hami.estudio1@gmail.com",
  phoneDisplay: "+92 345 7254660",
  phoneTel: "+923457254660",
  whatsappNumber: "923457254660",
  instagramHandle: "@hami.estudio",
  instagramUrl: "https://www.instagram.com/hami.estudio",
  facebookUrl: "https://www.facebook.com/share/1JPYtF948D/",
  locations: ["Lahore", "Islamabad", "Gujrat", "Murree", "Karachi"],
  /** shown on the Contact page (client request: only these two) */
  contactLocations: ["Gujrat", "Lahore"],
  country: "Pakistan",
  founder: "Hammad Mir",
  coFounder: "Mahin Ali Mir",
  businessDevelopment: "Aneeza Mir",
} as const;

export const WA_MESSAGE =
  "Hello HAMI ESTUDIO, I would like to discuss an architecture / interior design project.";

export const waLink = (msg: string = WA_MESSAGE) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(msg)}`;

export const NAV = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Studio", href: "/studio" },
  { label: "Journal", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export const PROCESS = [
  { n: "01", title: "Discovery", text: "Initial consultation, site visit and understanding client requirements." },
  { n: "02", title: "Concept Design", text: "Planning, moodboards and 3D conceptual visualization." },
  { n: "03", title: "Technical Review", text: "Working drawings, estimates and necessary approvals." },
  { n: "04", title: "Delivery", text: "Site supervision, material selection and project handover." },
] as const;

/** Genuine client testimonials only. Leave empty and the section stays hidden. */
export const TESTIMONIALS: import("./types").Testimonial[] = [];

/** Client marks shown in the "Trusted by" strip. Files live in /public/clients (light, single-colour). */
export const CLIENTS: { name: string; logo: string; w: number; h: number }[] = [
  { name: "Chenab Orchard", logo: "/clients/chenab-orchard.webp", w: 491, h: 140 },
  { name: "Saddique Emporium", logo: "/clients/saddique-emporium.webp", w: 185, h: 140 },
  { name: "River Garden Housing Scheme", logo: "/clients/river-garden.webp", w: 192, h: 140 },
  { name: "Spice Orchid", logo: "/clients/spice-orchid.webp", w: 263, h: 108 },
  { name: "Pak Army", logo: "/clients/pak-army.webp", w: 121, h: 140 },
];

/** Genuine client reviews (spelling lightly corrected). */
export const REVIEWS: { name: string; quote: string }[] = [
  { name: "tmhdesignstudio", quote: "He’s literally the best of the best! We will be working together for the long haul. I’m highly impressed with his turnaround and overall professionalism. Book him now!" },
  { name: "nayyarahusain", quote: "Prompt with his timelines and delivery. He understood the requirements and submitted as requested. Would definitely revert back again — highly recommended for future work to others as well." },
  { name: "andrecortellini", quote: "I had a very specific request and he was able to deliver it, with revision, in a very timely manner. Thank you very much!" },
  { name: "Ash Mann", quote: "Best in the business. Anyone who needs architect or project home design work, come to this man right here. He can do anything from A to Z." },
  { name: "shubham_s1999", quote: "Work was very good and looks professional. Definitely suggest to everyone." },
  { name: "chezplayamx", quote: "I appreciate the time and effort invested into the work delivered." },
];
