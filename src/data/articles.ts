import type { ImageAsset } from "./types";

export interface ArticleSection {
  h: string;
  p: string[];
  /** optional bullet list rendered after the paragraphs */
  list?: string[];
}

export interface Article {
  slug: string;
  title: string;
  /** 120-160 characters, used as meta description and card text */
  description: string;
  category: string;
  /** ISO dates */
  published: string;
  updated: string;
  readMinutes: number;
  image: ImageAsset;
  /** Direct 40-60 word answer shown first (featured-snippet / AI-answer friendly) */
  answer: string;
  sections: ArticleSection[];
  faqs?: { q: string; a: string }[];
  /** internal links shown at the end */
  related: { href: string; label: string }[];
}

/*
 * Editorial notes for whoever adds articles:
 * - Write from real studio experience. Do not invent statistics, prices, awards or client stories.
 * - One article = one question a real client asks. Lead with the direct answer, then explain.
 * - Add the article here and it is picked up automatically by the blog, the sitemap and the prerender step.
 */
export const articles: Article[] = [
  {
    slug: "what-does-an-architecture-firm-do",
    title: "What does an architecture firm do?",
    description:
      "An architecture firm plans, designs and documents buildings. Here is what that covers, from first sketch to site supervision, and when you need one.",
    category: "Guide",
    published: "2026-11-30",
    updated: "2026-11-30",
    readMinutes: 5,
    image: { src: "/images/hero-a.jpg", alt: "Curved glass and stone building seen from below against the sky", width: 830, height: 1478 },
    answer:
      "An architecture firm designs buildings and prepares the drawings and documents needed to get them approved and built. It turns your needs, budget and site into a coordinated design, and can also supervise construction so the finished building matches the design.",
    sections: [
      {
        h: "The short version",
        p: [
          "Clients usually come to an architecture firm with a plot, a brief and a rough budget. The firm's job is to turn those three things into a building that works, looks right and can actually be built and approved.",
          "That is more than drawing a nice elevation. It is planning, problem solving and coordination, carried through from the first conversation to the day you move in.",
        ],
      },
      {
        h: "What the work includes",
        p: ["The exact scope is agreed in your proposal, but most projects include some or all of these stages:"],
        list: [
          "Understanding the brief: how you live or work, how many rooms or workstations, what the budget allows.",
          "Site study: plot size, orientation, access, climate, neighbouring buildings and local building rules.",
          "Concept design: layouts, massing and 3D visualization so you can react to ideas early.",
          "Developed design: structure, services, materials and finishes resolved with the engineers.",
          "Drawings for approval and construction: the documents your contractor prices and builds from.",
          "Site supervision or project management, when it is part of the agreed scope.",
        ],
      },
      {
        h: "Architecture firm or contractor?",
        p: [
          "A contractor builds. An architecture firm designs and documents. Many clients appoint both: the architect prepares the drawings and specifications, the contractor prices and constructs, and the architect checks that the work follows the design if supervision is included.",
        ],
      },
      {
        h: "When do you need one?",
        p: [
          "Bring in an architect before you buy materials or start construction, ideally before you finalise the plot layout. Decisions about orientation, room placement and structure are cheap to change on paper and expensive to change on site.",
        ],
      },
    ],
    faqs: [
      { q: "Does an architecture firm also build the house?", a: "Not usually. The firm designs and documents the building. A contractor builds it, unless the firm has agreed in writing to take on construction." },
      { q: "Can an architect help with interiors too?", a: "Yes. Many studios, including HAMI ESTUDIO, design the building and the interior together so layout, light and materials work as one composition." },
    ],
    related: [
      { href: "/services/architectural-design", label: "Architectural design services" },
      { href: "/blog/architectural-design-process-stages", label: "The architectural design process, stage by stage" },
      { href: "/contact", label: "Discuss your design" },
    ],
  },
  {
    slug: "architecture-vs-interior-design",
    title: "Architecture vs interior design: the difference",
    description:
      "Architecture shapes the building itself; interior design shapes how its inside spaces look, feel and work. See how they differ and why they work best together.",
    category: "Guide",
    published: "2026-11-30",
    updated: "2026-11-30",
    readMinutes: 4,
    image: { src: "/images/luxury-residence-final.jpg", alt: "Calm white interior with arched openings", width: 1600, height: 746 },
    answer:
      "Architecture designs the building: its form, structure, layout and relationship to the site. Interior design shapes the inside spaces: furniture layout, materials, lighting, colour and joinery. Architecture decides the container; interior design decides how it is experienced. The best results come when both are planned together.",
    sections: [
      {
        h: "What architecture covers",
        p: [
          "Architecture deals with the building as a whole: how it sits on the plot, how the rooms connect, where the openings go, how it handles sun, heat and rain, and how it is structured and serviced. It also involves building regulations and approvals.",
        ],
      },
      {
        h: "What interior design covers",
        p: ["Interior design works inside that shell and focuses on how the space feels and is used day to day:"],
        list: [
          "Furniture layout and circulation within each room.",
          "Material and finish selection: flooring, stone, timber, paint and plaster.",
          "Lighting design, both fixed and decorative.",
          "Joinery such as wardrobes, kitchens, panelling and shelving.",
          "Soft furnishings, curtains and styling.",
        ],
      },
      {
        h: "Where they overlap",
        p: [
          "Ceiling heights, window positions, wall thickness, services routes and door locations are architectural decisions that strongly affect the interior. If the interior is considered late, you may find there is no wall long enough for the sofa or no neat place to hide ducting.",
        ],
      },
      {
        h: "Which one do you need?",
        p: [
          "Building a new house or commercial space: start with architecture and involve interior design early. Renovating a space whose structure is staying as it is: interior design may be enough, with an architect consulted if walls, openings or services change.",
        ],
      },
    ],
    faqs: [
      { q: "Can one studio do both?", a: "Yes. A studio that does both can keep the layout, structure and finishes consistent from the first sketch." },
      { q: "Should I hire the interior designer after the building is finished?", a: "It is better to involve them while the building is still on paper, so sockets, lighting, joinery and furniture positions are planned before walls are built." },
    ],
    related: [
      { href: "/services/interior-designing", label: "Interior designing services" },
      { href: "/services/architectural-design", label: "Architectural design services" },
      { href: "/blog/what-does-an-architecture-firm-do", label: "What does an architecture firm do?" },
    ],
  },
  {
    slug: "how-to-choose-an-architect-in-pakistan",
    title: "How to choose an architect in Pakistan",
    description:
      "A practical checklist for choosing an architect in Pakistan: registration, relevant work, communication, scope, fees and what to ask before you sign.",
    category: "Guide",
    published: "2026-11-30",
    updated: "2026-11-30",
    readMinutes: 6,
    image: { src: "/images/hero-c.jpg", alt: "Detail of a perforated tower facade", width: 830, height: 1478 },
    answer:
      "Choose an architect by checking their professional registration, reviewing completed work similar to your project, speaking to past clients, and comparing written proposals that state scope, stages, fees and revisions. Pick someone you can communicate with easily, because you will work together for months.",
    sections: [
      {
        h: "1. Check registration",
        p: [
          "In Pakistan, the profession is regulated by the Pakistan Council of Architects and Town Planners (PCATP). Ask for the architect's registration details and confirm them with the council if you want to be sure.",
        ],
      },
      {
        h: "2. Look at relevant, real work",
        p: [
          "A good portfolio for a home is not proof of skill on a hospital, and the reverse is also true. Look for projects close to your type and size, and ask which parts of each project the firm was responsible for. Be cautious about portfolios that mix concept images with built work without saying which is which.",
        ],
      },
      {
        h: "3. Talk to previous clients",
        p: ["Ask for one or two references and ask them practical questions:"],
        list: [
          "Were deadlines and meetings kept?",
          "Did the final cost stay close to what was discussed?",
          "How were changes and revisions handled?",
          "Was the architect responsive during construction?",
        ],
      },
      {
        h: "4. Compare proposals, not just prices",
        p: [
          "Ask each firm for a written proposal. It should state what is included (concept, drawings, approvals, supervision), how many revision rounds are included, the payment schedule and who owns the drawings. A lower fee that excludes half the work is not cheaper.",
        ],
      },
      {
        h: "5. Make sure you can talk to them",
        p: [
          "You will make hundreds of small decisions together. Choose a team that listens, explains clearly and replies on the channel you prefer, whether that is a call, email or WhatsApp.",
        ],
      },
    ],
    faqs: [
      { q: "Should I choose an architect before buying the plot?", a: "If you can, yes. An architect can look at orientation, access and local rules on a plot before you commit." },
      { q: "Is the cheapest proposal the best choice?", a: "Not necessarily. Compare what each proposal includes before comparing the fee." },
    ],
    related: [
      { href: "/faq", label: "Frequently asked questions" },
      { href: "/blog/architectural-design-cost-in-pakistan", label: "What affects architectural design fees in Pakistan" },
      { href: "/contact", label: "Start your project" },
    ],
  },
  {
    slug: "architectural-design-cost-in-pakistan",
    title: "What affects architectural design fees in Pakistan",
    description:
      "How architectural design fees are usually structured and what moves the price: project size, type, scope, location, finishes and how much supervision you want.",
    category: "Costs",
    published: "2026-11-30",
    updated: "2026-11-30",
    readMinutes: 5,
    image: { src: "/images/commercial-building-cover.jpg", alt: "Office ceiling with exposed services and lighting", width: 1540, height: 1156 },
    answer:
      "Architectural design fees in Pakistan depend on project size, building type, how much of the service you need (design only, full drawings, or supervision) and the complexity of the site and brief. Fees are usually agreed as a percentage of construction cost, a rate per square foot, or a fixed sum for defined stages.",
    sections: [
      {
        h: "Why there is no single price",
        p: [
          "A 10-marla house and a multi-storey commercial building are not comparable, and neither are a design-only package and a full service with supervision. Any firm that quotes a figure without asking about your plot, brief and scope is guessing. We therefore give written proposals after a first conversation rather than headline prices.",
        ],
      },
      {
        h: "How fees are commonly structured",
        p: ["Firms generally use one of three approaches, sometimes combined:"],
        list: [
          "A percentage of the estimated construction cost.",
          "A rate per square foot of covered area.",
          "A fixed lump sum for clearly defined stages.",
        ],
      },
      {
        h: "What moves the fee up or down",
        p: [],
        list: [
          "Size and number of floors.",
          "Type of building: a house, a commercial block and a mixed-use development need different levels of coordination.",
          "Scope: concept only, drawings for approval, full construction documents, interiors, landscape, supervision.",
          "Site conditions and approvals required by the local authority.",
          "Level of detail and bespoke elements such as custom joinery or facades.",
          "Number of revisions beyond those agreed.",
        ],
      },
      {
        h: "Design fees are different from construction cost",
        p: [
          "The architect's fee is a small share of the total project spend. Construction, materials, finishes and furnishing make up most of the budget. Good design decisions early can reduce waste and costly changes on site, which is where design effort pays back.",
        ],
      },
      {
        h: "What to ask for",
        p: [
          "Ask for a written proposal that lists the stages, deliverables, revision rounds, payment schedule and exclusions. With that in hand you can compare firms on equal terms.",
        ],
      },
    ],
    faqs: [
      { q: "Is supervision included in the design fee?", a: "Only if it is written into the scope. It is often priced as a separate stage." },
    ],
    related: [
      { href: "/faq", label: "FAQ: how much will my project cost?" },
      { href: "/blog/how-to-choose-an-architect-in-pakistan", label: "How to choose an architect in Pakistan" },
      { href: "/contact", label: "Request a proposal" },
    ],
  },
  {
    slug: "architectural-design-process-stages",
    title: "The architectural design process, stage by stage",
    description:
      "From the first conversation to handover: how an architectural design project moves through discovery, concept, technical review and delivery at HAMI ESTUDIO.",
    category: "Process",
    published: "2026-11-30",
    updated: "2026-11-30",
    readMinutes: 5,
    image: { src: "/images/hero-b.jpg", alt: "Black and white sweeping curved architectural structure", width: 904, height: 1356 },
    answer:
      "Our process has four stages: discovery (brief and site visit), concept design (planning, moodboards and 3D visuals), technical review (working drawings, estimates and approvals) and delivery (site supervision, material selection and handover). You approve each stage before the next begins.",
    sections: [
      {
        h: "01 Discovery",
        p: [
          "We start with an initial consultation and a site visit. We ask how you live or work, what you want to keep, what you want to change and what the budget looks like. The aim is a clear brief that we both agree on.",
        ],
      },
      {
        h: "02 Concept design",
        p: [
          "We develop layouts and massing, collect moodboards and prepare 3D visualization so you can see the proportions, light and materials. This is the stage for changing your mind cheaply: it is far easier to move a wall on screen than on site.",
        ],
      },
      {
        h: "03 Technical review",
        p: [
          "The approved concept is turned into working drawings and, where needed, coordinated with structure and services engineers. We prepare estimates and the documents needed for approvals from the relevant authority.",
        ],
      },
      {
        h: "04 Delivery",
        p: [
          "Depending on the agreed scope, we support site supervision, material selection and project handover. Clear drawings, specifications and regular communication keep the built result close to the design.",
        ],
      },
      {
        h: "How long does it take?",
        p: [
          "It depends on the size and type of project and on how quickly approvals and decisions come back. We set out a schedule in the written proposal rather than promising a number in advance.",
        ],
      },
    ],
    faqs: [
      { q: "Do I need to approve each stage?", a: "Yes. Each stage is reviewed with you before the next one starts, which keeps surprises to a minimum." },
    ],
    related: [
      { href: "/services/construction-documentation", label: "Construction documentation" },
      { href: "/services/3d-visualization", label: "3D visualization" },
      { href: "/studio", label: "About the studio" },
    ],
  },
  {
    slug: "designing-homes-for-pakistans-climate",
    title: "Designing homes for Pakistan's climate",
    description:
      "How orientation, shade, ventilation and materials make modern homes in Pakistan more comfortable, from hot plains cities to cooler hill locations.",
    category: "Residential",
    published: "2026-11-30",
    updated: "2026-11-30",
    readMinutes: 5,
    image: { src: "/images/luxury-villa-render.jpg", alt: "Courtyard with reflecting pool and planting", width: 1600, height: 1066 },
    answer:
      "Modern residential architecture in Pakistan works best when it responds to climate: orientation to control sun, deep overhangs and courtyards for shade and cross-ventilation, durable natural materials, and insulation suited to the location, whether that is a hot plains city or a cold hill town.",
    sections: [
      {
        h: "Start with the sun",
        p: [
          "Orientation is free. Where windows face, how deep the overhangs are and where the living areas sit relative to the afternoon sun affect comfort and energy use for the life of the house. Large west-facing glass without shade is hard to cool.",
        ],
      },
      {
        h: "Shade and air movement",
        p: [
          "Traditional South Asian houses used courtyards, verandas and high ceilings for good reason. Modern villas can borrow the same ideas: covered terraces, a central court or double-height space that lets hot air rise and escape, and openings positioned for cross-ventilation.",
        ],
      },
      {
        h: "Materials that age well",
        p: [
          "Thick masonry, natural stone, timber screens and textured plaster handle heat, dust and monsoon rain better than thin, glossy finishes. Honest, durable materials are also a big part of what makes a house feel timeless rather than dated.",
        ],
      },
      {
        h: "Different locations, different answers",
        p: [
          "A house in Lahore or Karachi faces long hot seasons and needs shade and ventilation first. A house in Murree sits in a cooler, wetter climate where insulation, roof drainage and capturing winter sun matter more. The same design cannot simply be copied between them.",
        ],
      },
      {
        h: "Efficient systems",
        p: [
          "Good passive design reduces the load on air conditioning. The services (HVAC, lighting, plumbing) should then be sized and routed with the architecture, not added afterwards.",
        ],
      },
    ],
    faqs: [
      { q: "What is modern residential architecture?", a: "It is home design that favours clear geometry, natural light, open planning and honest materials over ornament, adapted to the site and the way the family lives." },
    ],
    related: [
      { href: "/projects", label: "Explore our projects" },
      { href: "/services/landscape-design", label: "Landscape design" },
      { href: "/contact", label: "Discuss your design" },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
