/** A desktop (1440 × 900) or phone (390 × 844) screenshot in /public/projects. */
export interface Shot {
  src: string;
  alt: string;
  phone?: boolean;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface CaseStudy {
  role: string;
  status: string;
  problem: string;
  /** What was built and why, each part beside a screenshot of it. */
  parts: { title: string; body: string; shots: Shot[] }[];
  results: string[];
  next?: string;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  platforms: string[];
  stack: string[];
  cover: Shot;
  phone: Shot;
  links: ProjectLink[];
  study: CaseStudy;
  /** Colours and pattern behind the screenshots */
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

// Each project also has its own page at /work/<slug>, built from `study`.
export const projects: Project[] = [
  {
    slug: "movana",
    name: "Movana",
    tagline: "Delivery work for riders",
    description:
      "A rider app that shows what a job pays before it is accepted, then guides the rider from pickup to proof of delivery.",
    highlights: [
      "A code from the customer and a photo complete each delivery.",
      "The website lets visitors try a delivery in a 3D city.",
    ],
    platforms: ["Rider app", "API", "3D website"],
    stack: ["React Native (Expo)", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "Three.js"],
    cover: { src: "/projects/movana-cover.webp", alt: "Movana home page with a 3D lagoon city and a phone" },
    phone: { src: "/projects/movana-phone.webp", alt: "Movana Rider dashboard with an active delivery", phone: true },
    links: [
      { label: "Try a delivery", href: "https://movana-web-snowy.vercel.app/" },
      { label: "View code", href: "https://github.com/BusandCode/movana-rider" },
    ],
    theme: { bg: "#0A0F3D", fg: "#F5F0E6", pattern: "zigzag" },
    study: {
      role: "Rider app, API and website",
      status: "Website live, app in development",
      problem:
        "A rider on the road needs three answers quickly: where to go, what it pays and how to show the parcel arrived. Calls and messages scatter them.",
      parts: [
        {
          title: "One job, one screen",
          body: "Pickup, drop-off, package and pay sit together, with a call button beside each contact. A timeline shows every step already done and what comes next.",
          shots: [
            { src: "/projects/movana-detail.webp", alt: "Movana delivery details with progress timeline", phone: true },
            { src: "/projects/movana-proof.webp", alt: "Movana proof of delivery screen", phone: true },
            { src: "/projects/movana-earnings.webp", alt: "Movana earnings screen", phone: true },
          ],
        },
        {
          title: "Try it before you download it",
          body: "The website is a small playable delivery. You go online, accept an offer and watch the vehicle ride out, jump an opening bridge and hand over the parcel.",
          shots: [
            { src: "/projects/movana-jump.webp", alt: "A rider jumping the bridge at night on the Movana website" },
          ],
        },
        {
          title: "What could a week bring?",
          body: "Riders pick their days and an average fee, and falling parcels stack up into a weekly figure. The page says clearly that it is an estimate.",
          shots: [
            { src: "/projects/movana-plan.webp", alt: "Weekly earnings planner on the Movana website" },
          ],
        },
      ],
      results: [
        "The app covers sign-up, documents, bank details, deliveries and earnings.",
        "Anyone can test the delivery flow in a browser, on a laptop or a phone.",
        "Visitors can turn the animations off.",
      ],
      next: "Share the rider’s live position on the map.",
    },
  },
  {
    slug: "kilasroom",
    name: "Kilasroom",
    tagline: "Every class gets its own door",
    description:
      "A teaching platform for tutors who work on their own. Each class is a private room with its lessons, homework, quizzes and students inside.",
    highlights: [
      "Tutors share one code, then approve each student by name.",
      "Students pin questions to the exact second of a recorded lesson.",
    ],
    platforms: ["Web app", "3D website"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Three.js", "Supabase", "PostgreSQL", "Cloudflare R2", "Zod", "Vitest"],
    cover: { src: "/projects/kilasroom-cover.webp", alt: "Kilasroom home page: Every class gets its own door, beside a 3D corridor of classrooms" },
    phone: { src: "/projects/kilasroom-phone.webp", alt: "Kilasroom website on a phone", phone: true },
    links: [
      { label: "Visit website", href: "https://ekoyara.vercel.app/" },
    ],
    theme: { bg: "#074840", fg: "#F5F0E6", pattern: "eleko" },
    study: {
      role: "Sole full-stack engineer, my own product",
      status: "Live, still in development",
      problem:
        "A tutor who works alone often runs classes from a group chat. Every student sees the others’ phone numbers, homework gets buried by lunch, and anyone with the link can walk in.",
      parts: [
        {
          title: "The tutor stands at the door",
          body: "A class code only sends a request. The tutor sees the name and lets the student in, or doesn’t. The database checks that decision each time a lesson, a file or a mark is opened.",
          shots: [
            { src: "/projects/kilasroom-requests.webp", alt: "Class page with two students waiting to join and three already approved" },
          ],
        },
        {
          title: "Ask at the exact second",
          body: "A student pauses a recorded lesson and asks about that moment. The tutor’s answer then appears under the video whenever playback reaches it, and the student carries on from where they stopped.",
          shots: [
            { src: "/projects/kilasroom-question.webp", alt: "A recorded lesson about the heart with a tutor’s answer under the video" },
          ],
        },
        {
          title: "Walk in before you sign up",
          body: "Scrolling the home page takes visitors down a 3D corridor and through a door into the classroom. The words load first, and slower phones get a still picture instead.",
          shots: [
            { src: "/projects/kilasroom-door.webp", alt: "A yellow door opening into a 3D classroom" },
            { src: "/projects/kilasroom-classroom.webp", alt: "Inside the 3D classroom, with Ẹ káàbọ̀, Yoruba for welcome, on the board" },
          ],
        },
      ],
      results: [
        "Lessons, homework, quizzes, attendance, class chat and certificates work today.",
        "Automated tests check that outsiders cannot open a class or its files.",
        "Uploads go straight to private storage, and each link to a file expires.",
      ],
      next: "Live lessons, and an AI study helper that explains without doing the homework.",
    },
  },
  {
    slug: "hurkify",
    name: "Hurkify",
    tagline: "A company website that brings enquiries",
    description:
      "The website of a Lagos technology company, covering software, IT support and healthcare registration.",
    highlights: [
      "Every enquiry is checked before it reaches the team’s inbox.",
      "Healthcare registration has its own page for people searching for it.",
    ],
    platforms: ["Website"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Formspree", "Supabase"],
    cover: { src: "/projects/hurkify-cover.webp", alt: "Hurkify home page: Better systems. Stronger businesses." },
    phone: { src: "/projects/hurkify-phone.webp", alt: "Hurkify website on a phone", phone: true },
    links: [
      { label: "Visit website", href: "https://hurkifytechologylimited.com" },
      { label: "View code", href: "https://github.com/BusandCode/hurkify-technology-limited" },
    ],
    theme: { bg: "#15120E", fg: "#F5F0E6", pattern: "lattice" },
    study: {
      role: "Frontend developer",
      status: "Live",
      problem:
        "Hurkify serves two very different visitors: a business that needs software, and a clinic that needs help registering with the regulator. Both should find their answer quickly and know how to get in touch.",
      parts: [
        {
          title: "Healthcare gets room of its own",
          body: "Clinics looking for registration help land on a dedicated page that explains the steps, instead of digging through a general services list.",
          shots: [
            { src: "/projects/hurkify-health.webp", alt: "Healthcare section of the Hurkify website" },
            { src: "/projects/hurkify-hefamaa.webp", alt: "HEFAMAA registration page" },
          ],
        },
        {
          title: "A form that reports the truth",
          body: "The form checks each field, and says “sent” only after the mail service confirms it. If sending fails, email and WhatsApp are right beside it.",
          shots: [
            { src: "/projects/hurkify-contact.webp", alt: "Hurkify enquiry form" },
          ],
        },
      ],
      results: [
        "Live on the company’s own domain.",
        "Test enquiries from both forms arrived in the company inbox.",
        "Automated tests cover the enquiry forms.",
      ],
    },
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
      "Built Clune and Hemera as the only engineer.",
      "Designed payment systems with a single payment-status lifecycle and approval workflows.",
      "Set up role-based access control for more than ten kinds of staff.",
      "Integrated Paystack, Flutterwave, wallet payments, Dojah KYC and push notifications.",
      "Sent out test builds with EAS Build; hosted the server on Render.",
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
