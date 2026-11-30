export interface LegalSection {
  id: string;
  title: string;
  /** Paragraphs; a string starting with "- " is rendered as a list item. */
  body: string[];
}

export const LEGAL_UPDATED = "30 November 2026";

export const TERMS: LegalSection[] = [
  {
    id: "about",
    title: "About these terms",
    body: [
      "These terms cover two things: your use of hamiestudio.site, and the architecture, interior and design services we provide as HAMI ESTUDIO. If you browse the site or hire us, you are agreeing to them.",
      "Every project is a little different. When we send you a proposal or agreement, it spells out the details for your job. If it says something different from this page, the proposal wins.",
    ],
  },
  {
    id: "services",
    title: "What we do for you",
    body: [
      "We offer architectural design, master planning, interior design, landscape design, 3D visualization, MEP coordination, BIM modeling, construction documentation and project management. The exact scope of your job is written down in our proposal before work begins.",
      "If you ask for something outside that scope, we will tell you, give you a price and a timeline, and start only once you agree.",
    ],
  },
  {
    id: "fees",
    title: "Fees and payment",
    body: [
      "Our fees, stages and payment schedule are in your proposal. Most projects are paid in stages, and the next stage starts once the previous one is paid.",
      "Third-party costs such as authority fees, printing, courier, site surveys and travel outside the agreed cities are not included unless the proposal says so. We will always tell you before spending on your behalf.",
      "If a payment is late, we may pause work until it is settled. We would much rather talk about it early, so please just call us.",
    ],
  },
  {
    id: "revisions",
    title: "Revisions and approvals",
    body: [
      "Each stage includes the rounds of revisions listed in your proposal. Once you approve a stage, we build the next one on top of it. Changing an approved stage later can mean extra time and extra fees, and we will explain why before we do it.",
    ],
  },
  {
    id: "client",
    title: "What we need from you",
    body: [
      "- Correct information about your site, plot, budget and requirements.",
      "- Access to the site and the people who make decisions, when we need it.",
      "- Feedback and approvals within a reasonable time.",
      "- Confirmation that you own the property, or have the owner’s permission to build or renovate.",
      "Approvals from city or development authorities follow their own timelines. We prepare and submit the drawings, but we cannot control how long an authority takes.",
    ],
  },
  {
    id: "ownership",
    title: "Drawings, designs and copyright",
    body: [
      "We are the authors of the drawings, models, renders and documents we produce, and the copyright stays with us. Once your final payment is made, you receive the right to use them for the project they were made for.",
      "Please do not reuse them for another site or give them to another designer to copy without agreeing it with us first.",
      "We like to show our finished work. We may include your project in our portfolio or on social media, and we will leave it out, or hide names and locations, if you ask us in writing.",
    ],
  },
  {
    id: "construction",
    title: "Construction and contractors",
    body: [
      "Unless your proposal includes it, we are not the contractor. We are not responsible for a contractor’s workmanship, material quality, schedule or costs. If you add site supervision or project management to our scope, we will do it as described in the proposal.",
    ],
  },
  {
    id: "imagery",
    title: "Renders, concepts and sample projects",
    body: [
      "Renders and concept images show design intent. The finished building can differ slightly in colour, texture, light and detail because of materials, site conditions and construction methods.",
      "Some projects shown on this website are illustrative concept pieces rather than completed client work, and they are marked that way on the page.",
    ],
  },
  {
    id: "ending",
    title: "Pausing or ending a project",
    body: [
      "Either of us can end the work by telling the other in writing. You pay for the work already done and any costs already committed. Final files for unpaid work are held back until the balance is settled.",
    ],
  },
  {
    id: "liability",
    title: "Our responsibility",
    body: [
      "We work with professional care and skill. As far as the law allows, we are not liable for indirect or knock-on losses, such as lost profit or delays caused by others. Our total liability for a project is limited to the fees you paid us for the service in question.",
      "Nothing here limits any right you have that cannot be limited by law.",
    ],
  },
  {
    id: "website",
    title: "Using this website",
    body: [
      "The text, images, drawings and design on this site belong to HAMI ESTUDIO or are used with permission. Please do not copy or republish them without asking.",
      "The site is provided as it is. We take care to keep it accurate and available, but we cannot promise it will never contain a mistake or go offline. Links to other sites are for your convenience, and we are not responsible for what they contain.",
    ],
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: [
      "We may update these terms from time to time. The date at the top shows when they last changed. Work already agreed in writing continues under the terms in that agreement.",
    ],
  },
  {
    id: "law",
    title: "Governing law",
    body: [
      "These terms are governed by the laws of Pakistan. If a disagreement comes up, we will first try to sort it out by talking. If that does not work, the courts of Pakistan can decide it.",
    ],
  },
  {
    id: "contact",
    title: "Questions",
    body: ["Anything unclear? Email or call us and we will explain it in plain words."],
  },
];

export const PRIVACY: LegalSection[] = [
  {
    id: "short",
    title: "The short version",
    body: [
      "We only collect what you choose to send us. We use it to reply to you and to do the work you ask for. We do not sell your details, and this site does not run advertising or tracking tools.",
    ],
  },
  {
    id: "collect",
    title: "What we collect",
    body: [
      "- Enquiries: when you use the contact form, your name, type of work, place and message are put into a WhatsApp message that you send to us. We receive what you send, along with the phone number you use.",
      "- Email and phone: if you write or call, we keep your message and contact details so we can reply.",
      "- Newsletter: if you sign up, your email app opens with a message to us containing your address. We only get it when you press send.",
      "- Project information: once you hire us, we keep the plans, photos, site details and documents you share so we can do the work.",
    ],
  },
  {
    id: "use",
    title: "How we use it",
    body: [
      "To answer your questions, prepare proposals and deliver projects, to send studio updates if you asked for them, and to keep our records in order. That is all.",
    ],
  },
  {
    id: "sharing",
    title: "Who else is involved",
    body: [
      "We do not sell or rent personal information. A few services touch the site or your messages:",
      "- Our website host delivers the pages and keeps ordinary server logs, which can include your IP address and browser type.",
      "- Google Fonts supplies the typefaces. Your browser contacts Google to load them.",
      "- WhatsApp, Instagram and your email provider handle the messages you send through them, under their own privacy policies.",
      "We may also share project details with consultants, engineers or contractors, but only when it is needed for your project and, where it matters, with your agreement. We will disclose information if the law requires us to.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies and storage",
    body: [
      "This site does not set cookies. It uses your browser’s temporary session storage for one small thing: remembering that you have already seen the opening animation, so it does not replay on every page. It clears when you close the tab.",
      "If we ever add analytics, we will update this page and say what we measure.",
    ],
  },
  {
    id: "keep",
    title: "How long we keep it",
    body: [
      "Enquiries that do not become projects are kept for as long as they are useful for follow-up, and deleted when you ask. Project records are kept for the life of the project and for as long as our accounting and legal duties require. Newsletter addresses are kept until you unsubscribe.",
    ],
  },
  {
    id: "rights",
    title: "Your choices",
    body: [
      "You can ask us to show you what we hold about you, correct it, or delete it. You can also unsubscribe from the newsletter at any time. Email us and we will take care of it, usually within a few working days.",
    ],
  },
  {
    id: "security",
    title: "Keeping it safe",
    body: [
      "We take sensible steps to protect your information, such as keeping files in access-controlled accounts. No method of sending data over the internet is completely secure, so please do not send us passwords or financial card details by message.",
    ],
  },
  {
    id: "children",
    title: "Children",
    body: ["This site is meant for adults planning a building or interior project. We do not knowingly collect information from children."],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: ["If we change how we handle information, we will update this page and the date at the top."],
  },
  {
    id: "contact",
    title: "Get in touch",
    body: ["For anything about your information, contact us using the details below."],
  },
];
