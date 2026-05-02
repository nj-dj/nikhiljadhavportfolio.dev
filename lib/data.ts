import {
  BadgeCheck,
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  Github,
  Globe2,
  Linkedin,
  Mail,
  ShieldCheck,
  Sparkles,
  Wrench
} from "lucide-react";

export const profile = {
  name: "Nikhil Dilip Jadhav",
  title: "Full Stack Developer | Applied GenAI Engineer",
  location: "Mumbai, India",
  email: "nikjadhav9@gmail.com",
  resumeUrl: "/Applied GenAI-Nikhil-Jadhav-Full Stack Developer.pdf",
  linkedIn: "https://www.linkedin.com/in/nikhil-jadhav-2a131235/",
  github: "https://github.com/nikhiljadhav",
  summary:
    "Full Stack Engineer with 7+ years of experience building enterprise SaaS, ecommerce, HR automation, and production web platforms. Currently focused on Applied GenAI, integrating LLM APIs into real systems for support automation, ticket summarization, and knowledge workflows.",
  intro:
    "I build secure, scalable product experiences across frontend, backend, data, and AI-assisted workflows, with a strong track record of shipping production modules for SaaS, ecommerce, booking, and enterprise HR systems."
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" }
];

export const highlights = [
  { label: "Years Experience", value: "7+" },
  { label: "Core Modules Shipped", value: "40+" },
  { label: "SaaS Devices Managed", value: "310+" },
  { label: "Performance Gains", value: "120x" }
];

export const focusAreas = [
  {
    icon: BrainCircuit,
    title: "Applied GenAI",
    description:
      "LLM API integration, prompt templates, ticket summaries, smart replies, token controls, and fallback strategies."
  },
  {
    icon: ShieldCheck,
    title: "Secure SaaS Engineering",
    description:
      "RBAC, 2FA, session security, multi-tenant data models, validation, and production-ready access control."
  },
  {
    icon: BarChart3,
    title: "Analytics & Reporting",
    description:
      "Dashboards, CSV exports, usage trends, operational KPIs, query optimization, and data synchronization."
  }
];

export const skillGroups = [
  {
    title: "Frontend",
    icon: Code2,
    skills: [
      { name: "React / Next.js", level: 92 },
      { name: "TypeScript", level: 88 },
      { name: "Tailwind CSS / shadcn/ui", level: 90 },
      { name: "JavaScript / jQuery", level: 94 },
      { name: "HTML5 / CSS3", level: 95 },
      { name: "AngularJS", level: 78 }
    ]
  },
  {
    title: "Backend",
    icon: Database,
    skills: [
      { name: "PHP / Laravel", level: 94 },
      { name: "Node.js", level: 82 },
      { name: "REST APIs", level: 92 },
      { name: "Prisma ORM", level: 84 },
      { name: "SOAP Integrations", level: 78 },
      { name: "Authentication / RBAC", level: 90 }
    ]
  },
  {
    title: "Data & DevOps",
    icon: Wrench,
    skills: [
      { name: "MySQL", level: 94 },
      { name: "PostgreSQL", level: 86 },
      { name: "Redis Caching", level: 80 },
      { name: "CI/CD", level: 82 },
      { name: "Testing & Debugging", level: 84 },
      { name: "Documentation", level: 88 }
    ]
  },
  {
    title: "AI & Product",
    icon: Sparkles,
    skills: [
      { name: "LLM APIs", level: 84 },
      { name: "Prompt Engineering", level: 86 },
      { name: "Context-Aware AI Workflows", level: 82 },
      { name: "UX/UI Collaboration", level: 88 },
      { name: "Agile Delivery", level: 90 }
    ]
  }
];

export const experiences = [
  {
    company: "Highguts Solutions",
    role: "Freelance Software Engineer",
    client: "OTTSIM - AI-Enhanced SaaS Platform",
    duration: "Mar 2025 - Feb 2026",
    description:
      "Built AI-assisted SaaS modules across frontend, backend, authentication, reporting, and data infrastructure.",
    achievements: [
      "Implemented LLM-powered ticket summarization and smart replies using context-aware prompts and API-based LLM integration.",
      "Built analytics dashboards with Recharts for carrier usage, geographic distribution, top consumers, and CSV exports.",
      "Designed PostgreSQL schemas with Prisma, cache tables, background sync jobs, NextAuth.js, 2FA, JWT sessions, and responsive shadcn/ui interfaces."
    ]
  },
  {
    company: "Sinaz Techsol Pvt Ltd",
    role: "Full Stack Developer",
    client: "HunkiDori",
    duration: "Dec 2023 - Feb 2025",
    description:
      "Developed and optimized ecommerce modules, admin tooling, referral workflows, and performance-critical database operations.",
    achievements: [
      "Reduced page load time by 40% across product catalogue, cart, and checkout flows using Laravel, JavaScript, and MySQL.",
      "Improved API response time by 50% through MySQL query optimization, indexing, and cleaner data access patterns.",
      "Built custom admin panels, reusable Laravel components, REST APIs, wallet flows, OTP authentication, and seller onboarding modules."
    ]
  },
  {
    company: "Highguts Solutions",
    role: "Freelance Software Engineer",
    client: "Village Aroma Resort",
    duration: "Jun 2022 - Dec 2023",
    description:
      "Delivered a full hotel room booking platform with admin, vendor, customer, inventory, pricing, and availability workflows.",
    achievements: [
      "Developed real-time booking, availability checks, cancellations, and dashboard features using PHP and MySQL.",
      "Built APIs and AJAX integrations for smoother booking, payment, and customer-management experiences.",
      "Handled requirements, production support, deployments, responsiveness, and cross-browser compatibility independently."
    ]
  },
  {
    company: "Justdial Ltd",
    role: "Software Development Engineer - 2",
    duration: "Oct 2018 - Jun 2022",
    description:
      "Engineered internal HR automation, SSO, dashboards, permission systems, payroll, recruitment, and reporting modules at scale.",
    achievements: [
      "Built a centralized HR system with SSO and role-based access for HR, Accounts, Consultants, and Employees.",
      "Automated onboarding, payroll, attendance, absconding alerts, recruitment workflows, referral payments, and consultant invoices.",
      "Optimized MySQL schemas and queries while supporting PAN India users across multiple departments."
    ]
  }
];

export const projects = [
  {
    title: "OTTSIM Platform",
    category: "SaaS",
    description:
      "AI-enhanced enterprise SaaS platform for managing 310+ mobile hotspot devices with real-time monitoring, reporting, RBAC, 2FA, and LLM-powered support workflows.",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Node.js",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "LLM APIs",
      "Tailwind"
    ],
    metrics: ["21-120x cache performance gains", "90% fewer external API calls", "60+ granular permissions"],
    liveUrl: null
  },
  {
    title: "HunkiDori",
    category: "Ecommerce",
    description:
      "Indian beauty and personal care ecommerce site with product catalogue, checkout, wallet, referral cashback, OTP login, vendor operations, and admin dashboards.",
    technologies: ["Laravel", "PHP", "MySQL", "JavaScript", "REST APIs", "jQuery"],
    metrics: ["40% faster page loads", "50% faster API responses", "25% mobile retention lift"],
    liveUrl: "https://hunkidori.in"
  },
  {
    title: "Village Aroma Resort",
    category: "Booking",
    description:
      "Hotel room booking platform with real-time availability, customer booking flows, owner dashboards, pricing, cancellations, payments, and production support.",
    technologies: ["PHP", "MySQL", "JavaScript", "AJAX", "REST APIs", "CSS3"],
    metrics: ["Real-time availability", "Admin and owner dashboards", "Production deployments"],
    liveUrl: null
  },
  {
    title: "myJD",
    category: "Enterprise",
    description:
      "Internal enterprise application with normalized database architecture, REST APIs, role management, stakeholder-led workflows, and React-driven UI improvements.",
    technologies: ["PHP", "MySQL", "React", "JavaScript", "REST APIs", "jQuery"],
    metrics: ["25% app performance improvement", "User and role management", "Normalized architecture"],
    liveUrl: null
  },
  {
    title: "HR System (SSO)",
    category: "Enterprise",
    description:
      "Centralized HR automation platform with SSO, dashboards, employee records, payroll, attendance, recruitment workflows, alerts, and reporting.",
    technologies: ["PHP", "MySQL", "AngularJS", "JavaScript", "REST APIs", "HTML5"],
    metrics: ["SSO access", "Role-based permissions", "PAN India support"],
    liveUrl: null
  },
  {
    title: "Customer Experience Module",
    category: "Enterprise",
    description:
      "Complaint and feedback module for creating, assigning, tracking, and notifying teams about customer issues through structured workflows.",
    technologies: ["PHP", "MySQL", "AngularJS", "JavaScript", "REST APIs"],
    metrics: ["Mailer notifications", "Team assignment flows", "Database normalization"],
    liveUrl: null
  },
  {
    title: "Vineet Barnwal",
    category: "WordPress",
    description:
      "Responsive WordPress website focused on personal branding, clear content architecture, fast navigation, and a polished public web presence.",
    technologies: ["WordPress", "Theme Customization", "Responsive UI", "SEO"],
    metrics: ["WordPress Project", "Live public site", "Mobile-first layout"],
    liveUrl: "https://vineetbarnwal.com/"
  },
  {
    title: "Sinaz Techsol",
    category: "WordPress",
    description:
      "Corporate WordPress website for a technology solutions brand, built to communicate services, credibility, and conversion paths clearly.",
    technologies: ["WordPress", "CMS", "Responsive UI", "SEO"],
    metrics: ["WordPress Project", "Business website", "CMS-managed content"],
    liveUrl: "https://sinaztechsol.com/"
  }
];

export const contactLinks = [
  { label: "Email", href: `mailto:${profile.email}`, value: profile.email, icon: Mail },
  { label: "LinkedIn", href: profile.linkedIn, value: "linkedin.com/in/nikhil-jadhav-2a131235", icon: Linkedin },
  { label: "GitHub", href: profile.github, value: "github.com/nikhiljadhav", icon: Github },
  { label: "Location", href: "https://maps.google.com/?q=Mumbai, India", value: profile.location, icon: Globe2 }
];

export const education = [
  "M.Sc. IT - Mumbai University, 2015",
  "B.Sc. CS - Mumbai University, 2012"
];

export const credentials = [
  { icon: BadgeCheck, label: "Enterprise SaaS" },
  { icon: BrainCircuit, label: "Applied GenAI" },
  { icon: ShieldCheck, label: "Secure Systems" },
  { icon: BarChart3, label: "Analytics" }
];
