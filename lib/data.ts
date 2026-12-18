export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  platforms: string[];
  stack: string[];
  link?: string;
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
      "Food, laundry, meal plans and shopping in one place — two React Native apps and a web admin, all running on a single Supabase backend.",
    highlights: [
      "Customer app: food ordering, laundry pickup booking, weekly meal-plan subscriptions, product shopping and an in-app wallet funded through Flutterwave.",
      "Vendor app for restaurants and laundries: real-time order intake, status updates and short-video meal promotion.",
      "Web admin: orders, pricing, payments, withdrawals and user accounts, managed from one place.",
    ],
    platforms: ["Customer app", "Vendor app", "Web admin"],
    stack: ["React Native (Expo)", "TypeScript", "Supabase", "Flutterwave"],
    theme: { bg: "#B5532E", fg: "#F5F0E6", pattern: "sun" },
  },
  {
    slug: "clune",
    name: "Clune",
    tagline: "Fintech & vehicle commerce",
    description:
      "Buy a tricycle or e-bike outright or on installments. I was the sole engineer — designed, built, released and maintained the buyer app, admin dashboard and backend API.",
    highlights: [
      "Flex Pay installment financing and Buy Now outright purchase, on one canonical payment-status lifecycle.",
      "Paystack and in-app wallet payments, Dojah KYC verification and real-time order tracking.",
      "Admin panel with role-based access control across 10+ admin roles.",
    ],
    platforms: ["Buyer app", "Admin panel", "REST API"],
    stack: ["React Native (Expo)", "React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Paystack"],
    theme: { bg: "#1C2752", fg: "#F5F0E6", pattern: "rings" },
  },
  {
    slug: "movana",
    name: "Movana",
    tagline: "Logistics & delivery platform",
    description:
      "A rider app and real-time backend that keep deliveries moving — and keep everyone informed of where the package is.",
    highlights: [
      "React Native rider app: dashboard, delivery details, proof of delivery and location-based features.",
      "NestJS/TypeScript backend on PostgreSQL and Prisma, with real-time delivery tracking over Socket.IO.",
    ],
    platforms: ["Rider app", "Real-time API"],
    stack: ["NestJS", "React Native (Expo)", "PostgreSQL", "Prisma", "Socket.IO"],
    theme: { bg: "#0E7A45", fg: "#F5F0E6", pattern: "zigzag" },
  },
  {
    slug: "edamaa",
    name: "Edamaa",
    tagline: "Educational tutoring platform",
    description:
      "Video lessons where students can ask a question at the exact second they get stuck — and get answers from verified tutors.",
    highlights: [
      "Responsive frontend for video lessons, timestamped in-video Q&A and topic discussions.",
      "Live Q&A and livestreaming, with smooth Framer Motion transitions.",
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
      "Content managed in Sanity CMS, with Framer Motion animations.",
      "Validated contact form (React Hook Form + Zod) that sends email through Resend.",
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
      "Build frontend and backend features for an AI-powered career-guidance and skill-assessment platform, turning Figma designs into responsive React/TypeScript interfaces.",
      "Develop and integrate REST APIs for test delivery, scoring and reporting.",
      "Build the platform's core user flows: career-path recommendations for individuals, skill audits for organisations and candidate testing for recruiters.",
    ],
  },
  {
    type: "Contract",
    title: "Mobile Application Developer (Sole Full-Stack Engineer)",
    company: "Aurelius Ltd (Silver Group)",
    dates: "May 2026 – Nov 2026",
    points: [
      "Owned Clune end to end as the only engineer: architecture, React Native/Expo buyer app, React/TypeScript admin panel, Node.js/Express/TypeScript backend on PostgreSQL, deployment and production support.",
      "Designed and built the Flex Pay installment-financing system: a single canonical payment-status lifecycle, database schema and admin approval workflows.",
      "Architected the admin panel from scratch (Vite, React, TypeScript, TanStack Query, Zustand, Tailwind, React Router) with role-based access control across 10+ admin roles.",
      "Integrated Paystack and in-app wallet payments, Dojah KYC verification and FCM push notifications.",
      "Ran mobile releases with EAS Build and over-the-air (OTA) updates; deployed the backend on Render.",
      "Diagnosed and fixed production issues across the stack: Prisma schema drift, raw SQL constraint violations, payment-flow race conditions and UI state bugs.",
    ],
  },
  {
    type: "Internship · Part-time",
    title: "Software Engineer Intern",
    company: "Crediometer",
    dates: "Apr 2026 – Oct 2026",
    points: [
      "Built Android features in Kotlin, including NFC payment and voice payment flows, with a focus on performance and usability.",
      "Built responsive web interfaces and helped write Software Requirement Specifications (SRS) covering workflows, features and technical requirements.",
    ],
  },
  {
    type: "Part-time · Remote",
    title: "Frontend Developer",
    company: "Hurkify Technology Limited",
    dates: "Dec 2025 – Sep 2026",
    points: [
      "Built responsive web and mobile interfaces from Figma and maintained a reusable UI component system.",
      "Integrated REST APIs and payment flows for dynamic data and transactions.",
      "Built the Edamaa learning-platform frontend, including UI, animations and responsive layouts.",
      "Built the company website (hurkifytechologylimited.com).",
    ],
  },
];

export const skills: SkillGroup[] = [
  {
    label: "Frontend",
    items: [
      "React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS",
      "TanStack Query", "Zustand", "React Router", "React Hook Form", "Zod", "Framer Motion",
    ],
  },
  {
    label: "Mobile",
    items: ["React Native (Expo)", "EAS Build", "OTA updates", "Push notifications (FCM)", "Kotlin (Android)"],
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
