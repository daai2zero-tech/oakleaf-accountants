/**
 * Oakleaf Chartered Accountants — Site Content
 *
 * All copy lives here so it can be updated in one place.
 * Only verified facts are used. Items marked TODO need client confirmation.
 */

export const firm = {
  name: "Oakleaf Chartered Accountants",
  tagline: "Chartered Accountants in Derry / Londonderry",
  phone: "028 7151 7054",
  phoneTel: "tel:+442871517054",
  email: "oakleafaccounts@outlook.com",
  location: "Derry / Londonderry, Northern Ireland",
  // TODO: Confirm exact street address before launch — public sources conflict.
  streetAddress: null as string | null,
  // TODO: Confirm office hours before launch.
  officeHours: null as string | null,
  reviewSignal: "Trusted by clients across the North West with excellent reviews",
} as const;

export const services = [
  {
    slug: "accounting",
    title: "Accounting",
    shortDescription:
      "Clear, accurate financial reporting that gives you confidence in every number.",
    fullDescription:
      "From year-end accounts to management reporting, we ensure your financial records are precise, compliant, and presented in a way that supports sound decision-making. Whether you are a sole trader, partnership, or limited company, our accounting service is tailored to your needs.",
    icon: "ledger" as const,
    image: "/images/accounting.jpg",
  },
  {
    slug: "bookkeeping",
    title: "Bookkeeping",
    shortDescription:
      "Day-to-day financial records kept in order so you can focus on your business.",
    fullDescription:
      "Accurate bookkeeping is the foundation of a healthy business. We maintain your purchase and sales ledgers, bank reconciliations, and VAT records — keeping everything organised, up to date, and ready for your accountant or HMRC.",
    icon: "book" as const,
    image: "/images/bookkeeping.jpg",
  },
  {
    slug: "audit",
    title: "Audit",
    shortDescription:
      "Independent assurance that your accounts present a true and fair view.",
    fullDescription:
      "Our audit service provides the independent scrutiny your stakeholders expect. We carry out statutory audits for companies that require them, delivering clear findings and practical recommendations alongside full regulatory compliance.",
    icon: "shield" as const,
    image: "/images/audit.jpg",
  },
  {
    slug: "tax-consultancy",
    title: "Tax Consultancy",
    shortDescription:
      "Strategic tax advice to help you plan ahead and meet obligations efficiently.",
    fullDescription:
      "Tax legislation changes frequently. We help individuals and businesses navigate corporation tax, income tax, capital gains tax, and inheritance tax, ensuring you meet your obligations while making the most of available reliefs and allowances.",
    icon: "calculator" as const,
    image: "/images/tax.jpg",
  },
  {
    slug: "management-consultancy",
    title: "Management Consultancy",
    shortDescription:
      "Practical guidance to improve performance and support better business decisions.",
    fullDescription:
      "Beyond the numbers, we offer practical advice on business planning, cash-flow management, cost control, and growth strategy. Our aim is to help you make well-informed decisions that strengthen your business over time.",
    icon: "chart" as const,
    image: "/images/consultancy.jpg",
  },
] as const;

export type Service = (typeof services)[number];

export const whyChooseUs = [
  {
    title: "Chartered Expertise",
    description:
      "As chartered accountants, we are held to the highest professional standards of competence, ethics, and continuing development.",
  },
  {
    title: "Local Knowledge",
    description:
      "Based in Derry / Londonderry, we understand the local business landscape and the practical challenges facing businesses in the North West.",
  },
  {
    title: "Approachable Service",
    description:
      "We explain things in plain language and make ourselves available when you need us. No jargon, no unnecessary complexity.",
  },
  {
    title: "Tailored Advice",
    description:
      "Every client is different. We take time to understand your circumstances so that our advice is relevant, practical, and specific to you.",
  },
] as const;

export const aboutContent = {
  headline: "Trusted Chartered Accountants in Derry / Londonderry",
  intro:
    "Oakleaf Chartered Accountants provides professional accounting, tax, and advisory services to individuals and businesses across the North West of Northern Ireland.",
  approach:
    "We combine technical rigour with a straightforward, personal approach. Our clients value clear communication, reliable support, and advice they can act on with confidence.",
  commitment:
    "As chartered accountants, we adhere to the highest standards of professional conduct and keep our skills current through ongoing development — so you always receive informed, up-to-date guidance.",
  // TODO: Add founding year, team bios, and any professional body memberships once confirmed by the client.
} as const;

export const seo = {
  home: {
    title:
      "Oakleaf Chartered Accountants | Accountants in Derry / Londonderry",
    description:
      "Oakleaf Chartered Accountants — trusted accounting, tax consultancy, bookkeeping, audit, and management consultancy services in Derry / Londonderry, Northern Ireland.",
  },
  services: {
    title:
      "Our Services | Oakleaf Chartered Accountants, Derry / Londonderry",
    description:
      "Accounting, bookkeeping, audit, tax consultancy, and management consultancy from Oakleaf Chartered Accountants in Derry / Londonderry.",
  },
  about: {
    title: "About Us | Oakleaf Chartered Accountants, Derry / Londonderry",
    description:
      "Learn about Oakleaf Chartered Accountants — professional chartered accountancy services in Derry / Londonderry, Northern Ireland.",
  },
  contact: {
    title:
      "Contact Us | Oakleaf Chartered Accountants, Derry / Londonderry",
    description:
      "Get in touch with Oakleaf Chartered Accountants in Derry / Londonderry. Call 028 7151 7054 or email oakleafaccounts@outlook.com.",
  },
} as const;
