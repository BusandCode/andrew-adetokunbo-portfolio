export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  link?: string;
}

export interface Job {
  title: string;
  company: string;
  dates: string;
  points: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

// Static fallback content, sourced from Andrew's résumé.
// Swap for a Sanity query (see sanity/lib/client.ts) once the
// `project` documents are populated in the Sanity Studio.
export const projects: Project[] = [
  {
    slug: "hemera",
    name: "Hemera",
    tagline: "Everyday-Services Platform",
    description:
      "Two React Native mobile apps — a customer app and a vendor app for restaurants and laundries — plus a web admin dashboard, all on one Supabase backend. Customers order food, book laundry pickups, subscribe to weekly meal plans, shop products and pay from an in-app wallet funded through Flutterwave. Vendors get real-time order intake, status updates and short-video meal promotion; admins manage orders, pricing, payments, withdrawals and user accounts from one place.",
    stack: ["React Native (Expo)", "TypeScript", "Supabase", "Flutterwave"],
  },
  {
    slug: "clune",
    name: "Clune",
    tagline: "Fintech & Vehicle Commerce",
    description:
      "Sole engineer: designed, built, released and maintained the buyer mobile app, admin dashboard and backend API. Built installment financing (Flex Pay) and outright purchase (Buy Now) flows, KYC verification and real-time order tracking.",
    stack: ["React Native (Expo)", "React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Paystack"],
  },
  {
    slug: "movana",
    name: "Movana",
    tagline: "Logistics & Delivery Platform",
    description:
      "Built the React Native rider app — dashboard, delivery details, proof of delivery and location-based features — and the NestJS/TypeScript backend on PostgreSQL and Prisma, with real-time delivery tracking over Socket.IO.",
    stack: ["NestJS", "React Native (Expo)", "PostgreSQL", "Prisma", "Socket.IO"],
  },
  {
    slug: "edamaa",
    name: "Edamaa",
    tagline: "Educational Tutoring Platform",
    description:
      "Built the responsive frontend for video lessons, timestamped in-video Q&A, topic discussions, live Q&A and livestreaming.",
    stack: ["TypeScript", "React", "Tailwind CSS", "Framer Motion"],
    link: "https://edamaa.vercel.app/",
  },
  {
    slug: "hurkify",
    name: "Hurkify Technology Limited",
    tagline: "Corporate Website",
    description:
      "CMS-driven corporate site built with Sanity and Framer Motion animations, with a validated contact form (React Hook Form + Zod) that sends email through Resend.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Sanity CMS"],
    link: "https://hurkifytechologylimited.com",
  },
];

export const jobs: Job[] = [
  {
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
    title: "Software Engineer Intern",
    company: "Crediometer",
    dates: "Apr 2026 – Oct 2026",
    points: [
      "Built Android features in Kotlin, including NFC payment and voice payment flows, with a focus on performance and usability.",
      "Built responsive web interfaces and helped write Software Requirement Specifications (SRS) covering workflows, features and technical requirements.",
    ],
  },
  {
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
