export const SITE = {
  name: "HAMI ESTUDIO",
  tagline: "TIMELESS BY DESIGN",
  /** Change to your real domain (also update public/sitemap.xml and robots.txt) */
  url: "https://hamiestudio.site",
  email: "hami.estudio1@gmail.com",
  phoneDisplay: "03457254660",
  phoneTel: "+923457254660",
  whatsappNumber: "923457254660",
  instagramHandle: "@hami.estudio",
  instagramUrl: "https://www.instagram.com/hami.estudio",
  locations: ["Lahore", "Islamabad", "Gujrat", "Murree", "Karachi"],
  country: "Pakistan",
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
