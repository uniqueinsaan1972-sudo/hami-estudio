import type { ImageAsset } from "./types";

export interface AreaFaq { q: string; a: string }
export interface Area {
  slug: string;
  city: string;
  /** full <title>, max 65 chars */
  title: string;
  /** 70-160 chars */
  description: string;
  h1: string;
  lead: string;
  image: ImageAsset;
  sections: { h: string; p: string[] }[];
  /** neighbourhoods / areas named on the page */
  areas: string[];
  faqs: AreaFaq[];
  /** short Urdu summary (rendered with lang="ur" dir="rtl") */
  urdu: string;
  related: { href: string; label: string }[];
}

/*
 * One genuine page per city the studio actually serves (not a template repeated across many places).
 * Add facts only the studio can stand behind. Do not add completed-project claims here unless they are real.
 */
export const areas: Area[] = [
  {
    slug: "architects-in-lahore",
    city: "Lahore",
    title: "Architects in Lahore | DHA & Bahria Town | HAMI ESTUDIO",
    description:
      "HAMI ESTUDIO designs homes, villas and commercial buildings in Lahore, including DHA and Bahria Town. Architecture, interiors and approval-ready drawings.",
    h1: "Architects in Lahore",
    lead: "House design, villa architecture, commercial buildings and interiors for plots in Lahore, planned around your site, your family and the city's climate.",
    image: { src: "/images/luxury-residence-final.jpg", alt: "Calm white residential interior with arched openings", width: 1600, height: 746 },
    sections: [
      {
        h: "Architecture and interior design in Lahore",
        p: [
          "HAMI ESTUDIO is an architecture and interior design studio serving clients in Lahore. We design family homes and villas, small commercial buildings, offices and the interiors that go inside them, from the first layout sketch to construction drawings.",
          "Every plot in Lahore is different. We start with your plot size, orientation, neighbours and budget, then design a layout that suits how you live, not a copy of the house next door.",
        ],
      },
      {
        h: "Plot sizes and house design",
        p: [
          "Most residential work in Lahore is planned around standard plot sizes: 5 marla, 10 marla, 1 kanal and larger. One marla is 272.25 square feet and one kanal is 20 marla (5,445 square feet). A smaller plot needs careful planning of every room, stair and window; a kanal or larger plot allows courtyards, lawns, double-height spaces and a more relaxed plan.",
          "We can design a new house, remodel an existing one, or plan a ground-plus-floors building where the upper floors are rented out or kept for family.",
        ],
      },
      {
        h: "Approvals and local rules",
        p: [
          "Building plans in Lahore are normally approved by the authority that governs the plot, for example the Lahore Development Authority (LDA) or the society's own approval office in DHA or Bahria Town. Rules on covered area, setbacks, height and parking differ between them, so we check the applicable rules before design starts and prepare drawings in the format the authority needs.",
        ],
      },
      {
        h: "Designing for Lahore's climate",
        p: [
          "Lahore has long, hot summers and a monsoon season. Good orientation, shaded openings, cross-ventilation and durable materials make a house more comfortable and reduce cooling costs. We plan these early, because they are cheap decisions on paper and expensive to fix on site.",
        ],
      },
      {
        h: "How a project with us runs",
        p: [
          "Our four stages are discovery, concept design, technical review and delivery. You approve each stage before the next begins, and we give you a written proposal that states the scope, deliverables and payment schedule.",
        ],
      },
    ],
    areas: ["DHA Lahore", "Bahria Town Lahore", "Gulberg", "Johar Town", "Model Town"],
    faqs: [
      {
        q: "Do you design houses in DHA Lahore and Bahria Town?",
        a: "Yes. We design residential and commercial projects for plots in DHA Lahore, Bahria Town Lahore and other parts of the city. Send us your plot size and location and we will confirm the rules that apply.",
      },
      {
        q: "Who is the best architect in Lahore?",
        a: "The right architect depends on your project, plot and budget. Check professional registration, look at completed work similar to yours, speak to past clients and compare written proposals. Our guide explains how to choose an architect in Pakistan.",
      },
      {
        q: "Lahore mein ghar ka naqsha banwane ke liye kya chahiye?",
        a: "Plot ki file ya registry ki copy, plot ka size, aap ki zaroorat (kitne kamray, kitni manzil) aur budget. Is ke baad hum layout, 3D design aur approval ke liye drawings tayar karte hain.",
      },
      {
        q: "Architect ki fees kitni hoti hai?",
        a: "Fees project ke size, type aur scope par depend karti hai. Pehli baat-cheet ke baad hum written proposal dete hain jis mein stages, drawings aur payment schedule likha hota hai.",
      },
    ],
    urdu: "HAMI ESTUDIO لاہور میں گھروں، ولاز اور کمرشل عمارتوں کے لیے آرکیٹیکچر اور انٹیریئر ڈیزائن کی خدمات فراہم کرتا ہے۔ ڈی ایچ اے، بحریہ ٹاؤن، گلبرگ اور دیگر علاقوں میں گھر کا نقشہ، تھری ڈی ڈیزائن اور تعمیراتی ڈرائنگز کے لیے ہم سے رابطہ کریں۔",
    related: [
      { href: "/blog/how-to-choose-an-architect-in-pakistan", label: "How to choose an architect in Pakistan" },
      { href: "/blog/architectural-design-cost-in-pakistan", label: "What affects architectural design fees" },
      { href: "/services/architectural-design", label: "Architectural design services" },
      { href: "/services/interior-designing", label: "Interior designing services" },
    ],
  },
  {
    slug: "architects-in-gujrat",
    city: "Gujrat",
    title: "Architects in Gujrat | House & Commercial Design | HAMI ESTUDIO",
    description:
      "HAMI ESTUDIO designs homes, commercial buildings and interiors in Gujrat. Architecture, 3D design and construction drawings, planned around your plot.",
    h1: "Architects in Gujrat",
    lead: "House design, commercial architecture and interior design for plots in Gujrat, from first sketch to construction drawings.",
    image: { src: "/images/commercial-building-cover.jpg", alt: "Office ceiling with exposed services and lighting", width: 1540, height: 1156 },
    sections: [
      {
        h: "Architecture and interior design in Gujrat",
        p: [
          "HAMI ESTUDIO designs homes, shops, offices and interiors for clients in Gujrat. We work with you on the plot, the brief and the budget, and prepare the drawings your contractor needs to build with confidence.",
        ],
      },
      {
        h: "House design for Gujrat plots",
        p: [
          "Residential plots in Gujrat are commonly planned in marla and kanal sizes. We design layouts that make good use of the plot: well-lit living areas, practical kitchens, sensible circulation and room for the family to grow. We can also plan a building with a shop or office on the ground floor and a home above.",
        ],
      },
      {
        h: "Commercial and mixed-use buildings",
        p: [
          "For plazas, shops, offices and mixed-use buildings, we coordinate the plan, facade, structure and services so the building is efficient to build and easy to run. Early planning of parking, staircases, shop frontage and services avoids expensive changes later.",
        ],
      },
      {
        h: "Approvals and local rules",
        p: [
          "Requirements for building plans depend on the local municipal or development authority and on the type of building. We confirm the applicable rules at the start and prepare drawings in the format needed for approval.",
        ],
      },
      {
        h: "Climate-responsive design",
        p: [
          "Gujrat has hot summers, monsoon rain and cooler winters. Shaded openings, cross-ventilation, good roof drainage and durable materials keep buildings comfortable and low-maintenance.",
        ],
      },
    ],
    areas: ["Gujrat city", "Surrounding areas"],
    faqs: [
      {
        q: "Do you work in Gujrat?",
        a: "Yes. Gujrat is one of the two cities where we mainly work, together with Lahore. Contact us with your plot details and we will discuss your project.",
      },
      {
        q: "Who is the best architect in Gujrat?",
        a: "It depends on your project and budget. Check registration, review completed work similar to yours, speak to past clients and compare written proposals. Our guide explains how to choose an architect in Pakistan.",
      },
      {
        q: "Gujrat mein ghar ya dukan ka naqsha kaise banwayein?",
        a: "Plot ka size aur location, aap ki zaroorat aur budget bata dein. Hum layout, 3D design aur construction drawings tayar karte hain, aur har stage par aap ki approval lete hain.",
      },
    ],
    urdu: "HAMI ESTUDIO گجرات میں گھروں، دکانوں، دفاتر اور انٹیریئر کے لیے آرکیٹیکچر اور ڈیزائن کی خدمات فراہم کرتا ہے۔ گھر کا نقشہ، کمرشل بلڈنگ ڈیزائن اور تعمیراتی ڈرائنگز کے لیے ہم سے رابطہ کریں۔",
    related: [
      { href: "/blog/how-to-choose-an-architect-in-pakistan", label: "How to choose an architect in Pakistan" },
      { href: "/blog/architectural-design-process-stages", label: "The design process, stage by stage" },
      { href: "/services/architectural-design", label: "Architectural design services" },
      { href: "/projects", label: "Explore our projects" },
    ],
  },
];

export const getArea = (slug: string) => areas.find((a) => a.slug === slug);
