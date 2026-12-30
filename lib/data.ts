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
    tagline: "Parcel delivery, from order to payout",
    description:
      "I built one phone app for customers and riders, a website where businesses send parcels, an admin website, and the server behind them.",
    highlights: [
      "One app shows each person the right screens, for sending or for riding.",
      "Paystack payments, live tracking and a delivery code run through one API.",
    ],
    platforms: ["Customer and rider app", "Business website", "Admin website", "API"],
    stack: ["React Native (Expo)", "React", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "Socket.IO", "Paystack", "Three.js"],
    cover: { src: "/projects/movana-cover.webp", alt: "Movana home page with a 3D lagoon city and a phone" },
    phone: { src: "/projects/movana-app-rider.webp", alt: "Movana app for a rider, with an active delivery and a new offer", phone: true },
    links: [
      { label: "Try a delivery", href: "https://movana-web-snowy.vercel.app/" },
      { label: "Business website", href: "https://movana-business-seven.vercel.app/" },
      { label: "View code", href: "https://github.com/BusandCode/movana" },
    ],
    theme: { bg: "#0A0F3D", fg: "#F5F0E6", pattern: "zigzag" },
    study: {
      role: "Mobile app, websites and API",
      status: "Rider and business websites online, app in development",
      problem:
        "A delivery involves a sender, a rider and someone to settle problems. Calls and messages scatter the details, so I gave each of them a clear view of the same job.",
      parts: [
        {
          title: "One app, two roles",
          body: "I joined the customer and rider apps into one Expo app. People choose how they will use Movana when they sign up, and the server checks that role on every request.",
          shots: [
            { src: "/projects/movana-app-welcome.webp", alt: "Movana app asking whether you want to send parcels or deliver and earn", phone: true },
            { src: "/projects/movana-app-customer.webp", alt: "Movana app for a customer, with a parcel on the way", phone: true },
            { src: "/projects/movana-app-delivered.webp", alt: "A finished delivery in the Movana app, with the rider and the price", phone: true },
          ],
        },
        {
          title: "From offer to payout",
          body: "I built the rider’s whole job: the pay shown before accepting, calls and directions, a code and photo at the door, then earnings they can withdraw to their bank.",
          shots: [
            { src: "/projects/movana-app-job.webp", alt: "Rider’s delivery details with pickup, drop-off and contact buttons", phone: true },
            { src: "/projects/movana-app-rider.webp", alt: "Rider home with today’s earnings and an active delivery", phone: true },
            { src: "/projects/movana-app-earnings.webp", alt: "Rider earnings with a balance ready to withdraw", phone: true },
          ],
        },
        {
          title: "A website for businesses",
          body: "I built a React website where shops save their addresses, see the price first, pay through Paystack and follow every parcel. It uses the same server, riders and prices as the app.",
          shots: [
            { src: "/projects/movana-business-home.webp", alt: "Movana Business overview with counts and deliveries going on now" },
            { src: "/projects/movana-business-send.webp", alt: "Movana Business form for sending a parcel, with the price beside it" },
          ],
        },
        {
          title: "An admin website to run it",
          body: "I built the tools to approve riders and businesses, watch deliveries, and handle refunds and withdrawals. Every decision an admin makes is recorded. All these screens show sample data.",
          shots: [
            { src: "/projects/movana-admin-deliveries.webp", alt: "Movana Admin list of deliveries going on, with riders and prices" },
            { src: "/projects/movana-admin-businesses.webp", alt: "Movana Admin list of businesses waiting for approval" },
          ],
        },
        {
          title: "Try it before you download it",
          body: "I made the rider website a small playable delivery in Three.js. You go online, accept an offer and watch the vehicle ride out, jump an opening bridge and hand over the parcel.",
          shots: [
            { src: "/projects/movana-jump.webp", alt: "A rider jumping the bridge at night on the Movana website" },
          ],
        },
      ],
      results: [
        "Customers, riders, businesses and admins all work from one API.",
        "Server tests cover the main journeys, including payment, delivery and refunds.",
        "Anyone can test the delivery flow in a browser, on a laptop or a phone.",
      ],
      next: "Sending many parcels at once from a spreadsheet.",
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
