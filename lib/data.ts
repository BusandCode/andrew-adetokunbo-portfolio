export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  platforms: string[];
  stack: string[];
  link?: string;
  /** Button text for the link. Defaults to "Visit website". */
  linkLabel?: string;
  /** Visual treatment for the case-study panel */
  theme: { bg: string; fg: string; pattern: "rings" | "eleko" | "zigzag" | "sun" | "lattice" };
}

export interface Job {
  current?: boolean;
  type: string;
  title: string;
  company: string;
  dates: string;
  points: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

// Content sourced from Andrew's CV.
// Swap for a Sanity query (see sanity/lib/client.ts) once the
// `project` documents are populated in the Sanity Studio.
export const projects: Project[] = [
  {
    slug: "hemera",
    name: "Hemera",
    tagline: "Everyday-services platform",
    description:
      "Food, laundry, meal plans and shopping in one place: a customer app, a vendor app and a web admin sharing one backend.",
    highlights: [
      "Customers order meals, book laundry pickups, subscribe to weekly plans and top up an in-app wallet.",
      "Restaurants and laundries receive orders in real time and promote dishes with short videos.",
      "The team manages pricing, withdrawals and accounts from the browser.",
    ],
    platforms: ["Customer app", "Vendor app", "Web admin"],
    stack: ["React Native (Expo)", "TypeScript", "Supabase", "Flutterwave"],
    link: "https://hemeraweb.vercel.app/",
    theme: { bg: "#B5532E", fg: "#F5F0E6", pattern: "sun" },
  },
  {
    slug: "clune",
    name: "Clune",
    tagline: "Fintech & vehicle commerce",
    description:
      "Buy a tricycle or e-bike, either in full or in instalments. I created and maintained every part of it.",
    highlights: [
      "Flex Pay splits the price over several months; Buy Now settles it at once.",
      "Paystack checkout, Dojah identity checks and live order tracking.",
      "Staff see only what their role allows.",
    ],
    platforms: ["Buyer app", "Admin panel", "REST API"],
    stack: ["React Native (Expo)", "React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Paystack"],
    link: "https://clune-ten.vercel.app/",
    theme: { bg: "#1C2752", fg: "#F5F0E6", pattern: "rings" },
  },
  {
    slug: "movana",
    name: "Movana",
    tagline: "Logistics & delivery platform",
    description:
      "Keeps riders moving and everyone informed of where the package is.",
    highlights: [
      "Riders get a dashboard, job details, maps and proof of delivery.",
      "Socket.IO pushes each location change as it happens.",
    ],
    platforms: ["Rider app", "Real-time API"],
    stack: ["NestJS", "React Native (Expo)", "PostgreSQL", "Prisma", "Socket.IO"],
    link: "https://github.com/BusandCode/movana-rider",
    linkLabel: "View the code",
    theme: { bg: "#0E7A45", fg: "#F5F0E6", pattern: "zigzag" },
  },
  {
    slug: "edamaa",
    name: "Edamaa",
    tagline: "Educational tutoring platform",
    description:
      "Video lessons where students can ask a question at the exact second they get stuck — and get answers from verified tutors.",
    highlights: [
      "Questions are pinned to the moment in the video they refer to.",
      "Livestreams and topic discussions for learning together.",
    ],
    platforms: ["Web app"],
    stack: ["TypeScript", "React", "Tailwind CSS", "Framer Motion"],
    link: "https://edamaa.vercel.app/",
    theme: { bg: "#D99A1E", fg: "#15120E", pattern: "eleko" },
  },
  {
    slug: "hurkify",
    name: "Hurkify Technology",
    tagline: "Corporate website",
    description:
      "A CMS-driven company website the team can update without touching code, with a contact form that actually delivers.",
    highlights: [
      "Pages and posts are edited in Sanity.",
      "Enquiries are validated, then emailed through Resend.",
    ],
    platforms: ["Website", "CMS"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Sanity CMS"],
    link: "https://hurkifytechologylimited.com",
    theme: { bg: "#15120E", fg: "#F5F0E6", pattern: "lattice" },
  },
];

export const jobs: Job[] = [
  {
    current: true,
    type: "Full-time",
    title: "Software Engineer",
    company: "Salesplat",
    dates: "Sep 2026 – Present",
    points: [
      "Deliver features across the interface and the server for an AI-powered career-guidance and skill-assessment platform.",
      "Develop REST APIs for test delivery, scoring and reporting.",
      "Shape the core journeys: recommendations for individuals, skill audits for organisations and candidate testing for recruiters.",
    ],
  },
  {
    type: "Contract",
    title: "Sole Full-Stack Engineer",
    company: "Aurelius Ltd (Silver Group)",
    dates: "May 2026 – Nov 2026",
    points: [
      "Owned Clune from architecture to production support: buyer app, admin panel, API and database.",
      "Designed the instalment-financing system, with a single payment-status lifecycle and approval workflows.",
      "Set up role-based access control for more than ten kinds of staff.",
      "Integrated Paystack, wallet payments, Dojah KYC and push notifications.",
      "Ran releases with EAS Build and over-the-air updates; hosted the server on Render.",
      "Fixed production issues such as schema drift, SQL constraint violations and payment race conditions.",
    ],
  },
  {
    type: "Internship · Part-time",
    title: "Software Engineer Intern",
    company: "Crediometer",
    dates: "Apr 2026 – Oct 2026",
    points: [
      "Built NFC and voice payment flows for Android in Kotlin.",
      "Created web interfaces and helped write Software Requirement Specifications (SRS).",
    ],
  },
  {
    type: "Part-time · Remote",
    title: "Frontend Developer",
    company: "Hurkify Technology Limited",
    dates: "Dec 2025 – Sep 2026",
    points: [
      "Turned designs into responsive screens and maintained a reusable component library.",
      "Connected third-party services and payment flows.",
      "Built the Edamaa learning platform's interface and animations.",
      "Launched the company website.",
    ],
  },
];

export const skills: SkillGroup[] = [
  {
    label: "Web",
    items: [
      "React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS",
      "TanStack Query", "Zustand", "React Router", "React Hook Form", "Zod", "Framer Motion",
    ],
  },
  {
    label: "Mobile",
    items: ["React Native (Expo)", "EAS Build", "OTA updates", "Kotlin (Android)"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express", "NestJS", "REST API design", "Socket.IO", "Role-based access control (RBAC)"],
  },
  { label: "Database", items: ["PostgreSQL", "Prisma", "Supabase"] },
  {
    label: "Integrations",
    items: ["Paystack", "Flutterwave", "Wallet payments", "Dojah KYC", "Firebase Cloud Messaging", "Sanity CMS", "Resend"],
  },
  { label: "Tools", items: ["Git/GitHub", "Figma-to-code", "Vite", "Render", "Claude Code", "ChatGPT"] },
];
