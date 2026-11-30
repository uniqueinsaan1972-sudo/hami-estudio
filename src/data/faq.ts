export interface Faq {
  q: string;
  a: string;
  link?: { href: string; label: string };
}

export const FAQS: Faq[] = [
  {
    q: "How do I start a project with HAMI ESTUDIO?",
    a: "Message us on WhatsApp, call, email, or use the form on the contact page, which opens WhatsApp with your details ready to send. Tell us where the site is, what kind of space it is and what you have in mind. We usually reply within one working day.",
    link: { href: "/contact", label: "Go to contact" },
  },
  {
    q: "Which cities do you work in?",
    a: "We work across Lahore, Islamabad, Gujrat, Murree and Karachi. If your site is somewhere else, get in touch anyway and we will tell you what is possible.",
  },
  {
    q: "What services do you offer?",
    a: "Architectural design, master planning, interior design, landscape design, 3D visualization, MEP engineering, BIM modeling, construction documentation and project management. You can hire us for one of these or for the whole journey.",
    link: { href: "/services", label: "See all services" },
  },
  {
    q: "Do I need drawings or a plot plan before I contact you?",
    a: "No. The plot size, the location and a rough idea are enough to begin. Photos, sketches, Pinterest boards and your budget all help, but you can share them after the first conversation.",
  },
  {
    q: "How much will my project cost?",
    a: "It depends on the size of the project, its type, and how much you want from us: design only, full drawings, or design with project management. After a first conversation we send a written proposal with the scope, the stages and the fees, so you know everything before you commit.",
  },
  {
    q: "How long does a project take?",
    a: "A small interior and a full building are very different jobs, so we give you a schedule in the proposal rather than a guess here. Approvals from city or development authorities follow their own timelines, and we will keep you updated on them.",
  },
  {
    q: "How many revisions are included?",
    a: "Each stage of your proposal includes an agreed number of revision rounds. If you need more, we will tell you before we start and agree it with you first.",
    link: { href: "/terms", label: "Read the terms" },
  },
  {
    q: "Do you handle approvals and construction?",
    a: "We prepare the drawings and documents needed for approvals and for the contractor to build from. We are not the contractor unless we agree that in writing, but we can supervise and manage the project on your behalf if you add that to our scope.",
  },
  {
    q: "Who owns the drawings and designs?",
    a: "We keep the copyright, and once the final payment is made you can use them for the project they were made for. The terms page explains it in full.",
    link: { href: "/terms", label: "Terms and conditions" },
  },
  {
    q: "Are the projects on your website real?",
    a: "Some of them are illustrative concept pieces rather than completed client work, and they are labelled that way on the projects page. Ask us and we will share relevant examples for your type of project.",
    link: { href: "/projects", label: "View projects" },
  },
  {
    q: "What do you do with my information?",
    a: "We use it to reply to you and to do the work you ask for. We do not sell it and this site does not run tracking tools.",
    link: { href: "/privacy", label: "Privacy policy" },
  },
  {
    q: "What does an architecture firm do?",
    a: "An architecture firm designs buildings and prepares the drawings and documents needed to get them approved and built. It turns your needs, budget and site into a coordinated design, and can also supervise construction so the result matches the design.",
    link: { href: "/blog/what-does-an-architecture-firm-do", label: "Read the full guide" },
  },
  {
    q: "What is the difference between architecture and interior design?",
    a: "Architecture designs the building itself: its form, structure, layout and relationship to the site. Interior design shapes the inside spaces: furniture layout, materials, lighting and joinery. They work best when planned together.",
    link: { href: "/blog/architecture-vs-interior-design", label: "Architecture vs interior design" },
  },
  {
    q: "How do I choose an architect in Pakistan?",
    a: "Check professional registration, review completed work similar to your project, speak to past clients and compare written proposals that state scope, stages, fees and revisions. Choose a team you can communicate with easily.",
    link: { href: "/blog/how-to-choose-an-architect-in-pakistan", label: "Read the checklist" },
  },
  {
    q: "How much does architectural design cost in Pakistan?",
    a: "It depends on project size, building type and how much of the service you need. Fees are usually set as a percentage of construction cost, a rate per square foot or a fixed sum for defined stages. We give a written proposal after a first conversation.",
    link: { href: "/blog/architectural-design-cost-in-pakistan", label: "What affects design fees" },
  },
  {
    q: "How does the architecture design process work?",
    a: "Our process has four stages: discovery, concept design, technical review and delivery. You review and approve each stage before the next begins.",
    link: { href: "/blog/architectural-design-process-stages", label: "The process, stage by stage" },
  },
  {
    q: "What is modern residential architecture?",
    a: "Modern residential architecture favours clear geometry, natural light, open planning and honest materials over ornament, adapted to the site, climate and the way the family lives.",
    link: { href: "/blog/designing-homes-for-pakistans-climate", label: "Designing homes for Pakistan's climate" },
  },
  {
    q: "Who founded HAMI ESTUDIO?",
    a: "HAMI ESTUDIO was founded by Hammad Mir, CEO & Founder. Mahin Ali Mir is Co-Founder.",
    link: { href: "/studio", label: "Meet the studio" },
  },
];
