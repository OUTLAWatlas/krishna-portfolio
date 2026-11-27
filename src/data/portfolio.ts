/**
 * Single source of truth for every piece of content on the site.
 * Edit this file to update projects, patents, papers, skills and links.
 *
 * Values marked REPLACE are placeholders: swap them for the real handles,
 * URLs and DOIs before deploying. Components detect unset values and render
 * a neutral "pending" state instead of a broken or invented link.
 */

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export interface Profile {
  name: string;
  handle: string;
  role: string;
  university: string;
  degree: string;
  year: string;
  locationShort: string;
  locationLong: string;
  availability: string;
  statusBadge: string;
  statusBadgeShort: string;
  email: string;
  githubUsername: string;
  linkedinUrl: string;
  resumePath: string;
  photoPath: string;
  photoAlt: string;
  siteUrl: string;
}

export interface FlowNode {
  label: string;
  detail: string;
}

export type ProjectLinkKind = "deployment" | "source";

export interface ProjectLink {
  kind: ProjectLinkKind;
  label: string;
  href: string;
}

export interface Project {
  index: string;
  slug: string;
  name: string;
  category: string;
  summary: string;
  stack: string[];
  /** The first link is the card's primary route (live deployment wins over source). */
  links: ProjectLink[];
  flow: FlowNode[];
}

export type PatentStatus = "PROCESSED" | "FILED";

export interface Patent {
  status: PatentStatus;
  title: string;
  summary: string;
  inventors: string;
  applicationNo?: string;
  year: string;
}

export interface Paper {
  slot: string;
  /** Exact paper title. Leave empty until filled in; the area is shown instead. */
  title: string;
  area: string;
  venue: string;
  year: string;
  authors: string;
  /** Bare DOI, e.g. "10.1109/XXXX.2026.1234567". Leave empty until assigned. */
  doi: string;
}

export interface Hackathon {
  event: string;
  /** Host institution. Leave empty to show "NATIONAL FINAL". */
  host: string;
}

export interface Certification {
  title: string;
  issuer: string;
  completed: string;
  courseCount: number;
  coverage: string[];
  verifyUrl: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface NavItem {
  index: string;
  label: string;
  href: string;
}

/* ------------------------------------------------------------------ */
/* REPLACE: personal handles and links                                 */
/* ------------------------------------------------------------------ */

const GITHUB_USERNAME = "REPLACE_GITHUB_USERNAME";
const EMAIL = "REPLACE_EMAIL@example.com";
const LINKEDIN_URL = "https://www.linkedin.com/in/REPLACE_LINKEDIN_SLUG";
const SHREE_LIVE_URL = "https://REPLACE-SHREE-CONSULTANCY-DOMAIN.example";
const AWS_VERIFY_URL = "https://www.coursera.org/account/accomplishments/professional-cert/REPLACE_ID";

export const isPlaceholder = (value: string): boolean => value.includes("REPLACE");

const gh = (repo: string) => `https://github.com/${GITHUB_USERNAME}/${repo}`;

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

export const profile: Profile = {
  name: "Krishna Patil",
  handle: "KRISHNA_PATIL // SYS.ENG",
  role: "Backend & Systems Engineer",
  university: "Vishwakarma Institute of Technology, Pune",
  degree: "B.Tech Computer Engineering",
  year: "Second year",
  locationShort: "PUNE / MUMBAI, IN",
  locationLong: "Pune / Mumbai, Maharashtra, India",
  availability: "INTERNSHIPS & FREELANCE",
  statusBadge: "STATUS: OPEN TO BACKEND / SYSTEMS INTERNSHIPS & FREELANCE",
  statusBadgeShort: "STATUS: OPEN",
  email: EMAIL,
  githubUsername: GITHUB_USERNAME,
  linkedinUrl: LINKEDIN_URL,
  resumePath: "/resume.pdf",
  photoPath: "/krishna.jpg",
  photoAlt: "Portrait of Krishna Patil",
  siteUrl: "https://krishnapatil.dev",
};

export const nav: NavItem[] = [
  { index: "01", label: "SYSTEMS", href: "/#systems" },
  { index: "02", label: "RESEARCH & IP", href: "/#research" },
  { index: "03", label: "ABOUT & CERT", href: "/#about" },
  { index: "04", label: "CONTACT", href: "/#contact" },
];

export const hero = {
  headline: "Backend Systems, Telemetry Pipelines, and Applied AI.",
  subheadline: [
    "Architecting high-throughput backends, predictive digital twins, and operating system internals.",
    "12x national hackathon finalist with 3 IEEE research papers and 2 patents (1 processed, 1 filed).",
  ],
};

export const projects: Project[] = [
  {
    index: "01",
    slug: "urbanmemory",
    name: "UrbanMemory",
    category: "Spatial & Urban Data Engine",
    summary:
      "High-throughput backend and indexing engine built for persistent urban memory mapping and low-latency geospatial data retrieval.",
    stack: ["Go", "TypeScript", "PostgreSQL", "Redis"],
    links: [{ kind: "source", label: "VIEW SOURCE", href: gh("UrbanMemory") }],
    flow: [
      { label: "TS CLIENT", detail: "geo queries" },
      { label: "GO API", detail: "ingest + index" },
      { label: "REDIS", detail: "hot tile cache" },
      { label: "POSTGRES", detail: "spatial store" },
    ],
  },
  {
    index: "02",
    slug: "aerotwinhums",
    name: "AerotwinHUMS",
    category: "Digital Twin & Predictive Telemetry",
    summary:
      "Real-time health and usage monitoring platform ingesting CAN bus and MQTT hardware telemetry into a predictive machine learning pipeline.",
    stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Docker", "PyTorch", "CAN/MQTT"],
    links: [{ kind: "source", label: "VIEW SOURCE", href: gh("AerotwinHUMS") }],
    flow: [
      { label: "SENSORS", detail: "CAN / MQTT" },
      { label: "FASTAPI", detail: "ingest + validate" },
      { label: "PYTORCH", detail: "failure model" },
      { label: "POSTGRES", detail: "time series" },
      { label: "DASHBOARD", detail: "React twin" },
    ],
  },
  {
    index: "03",
    slug: "mos",
    name: "MOS",
    category: "Multi-Programming OS: Kernel Simulation",
    summary:
      "Complete C++ operating system kernel simulator implementing CPU scheduling, process synchronization, virtual memory paging, and disk scheduling algorithms.",
    stack: ["C++", "OS Internals", "Concurrency", "Memory Management"],
    links: [{ kind: "source", label: "VIEW SOURCE", href: gh("MOS") }],
    flow: [
      { label: "JOB CARDS", detail: "input spool" },
      { label: "SCHEDULER", detail: "CPU queues" },
      { label: "MMU", detail: "paging + TLB" },
      { label: "DISK I/O", detail: "SCAN / LOOK" },
    ],
  },
  {
    index: "04",
    slug: "shree-consultancy",
    name: "Shree Consultancy Website",
    category: "Freelance: Solo-Operator ERP & Tender Automation",
    summary:
      "Production public web portal paired with a custom solo-operator mini-ERP featuring automated corporate and government tender scraping, invoicing, and payment tracking.",
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Automated Scraping", "REST API"],
    links: [
      { kind: "deployment", label: "OPEN DEPLOYMENT", href: SHREE_LIVE_URL },
      { kind: "source", label: "GITHUB", href: gh("shree-consultancy") },
    ],
    flow: [
      { label: "TENDER SITES", detail: "gov + corporate" },
      { label: "SCRAPER", detail: "scheduled jobs" },
      { label: "NODE API", detail: "REST" },
      { label: "POSTGRES", detail: "ERP ledger" },
      { label: "PORTAL", detail: "public + admin" },
    ],
  },
];

export const patents: Patent[] = [
  {
    status: "PROCESSED",
    title: "Training Data Provenance Marketplace with On-Chain Shapley Rewards",
    summary:
      "Decentralized data attribution protocol calculating fair-value contributor payouts via game-theoretic Shapley values.",
    inventors: "Krishna Patil et al.",
    applicationNo: "",
    year: "2026",
  },
  {
    status: "FILED",
    title: "Random Forest BRSR Anomaly Detection with On-Chain Enforcement",
    summary:
      "Automated corporate sustainability compliance verification engine combining ensemble ML anomaly detection with immutable audit enforcement.",
    inventors: "Krishna Patil et al.",
    applicationNo: "",
    year: "2026",
  },
];

/* REPLACE: exact paper titles, authors, venues and DOIs from IEEE Xplore. */
export const papers: Paper[] = [
  {
    slot: "P1",
    title: "",
    area: "Machine learning systems",
    venue: "IEEE",
    year: "2026",
    authors: "K. Patil et al.",
    doi: "",
  },
  {
    slot: "P2",
    title: "",
    area: "Distributed data integrity",
    venue: "IEEE",
    year: "2026",
    authors: "K. Patil et al.",
    doi: "",
  },
  {
    slot: "P3",
    title: "",
    area: "Applied intelligent architectures",
    venue: "IEEE",
    year: "2026",
    authors: "K. Patil et al.",
    doi: "",
  },
];

export const hackathonSummary = {
  count: 12,
  role: "Team Lead",
  teams: ["Team OverClock", "MidnightCoders"],
};

export const hackathons: Hackathon[] = [
  { event: "Convolve 4.0", host: "IIT Guwahati" },
  { event: "Techfest", host: "IIT Bombay" },
  { event: "Cavista Hackathon", host: "" },
  { event: "Techfiesta 2026", host: "" },
];

export const about = {
  profile: [
    "Second-year Computer Engineering undergraduate at VIT Pune. I work on backend architecture, distributed systems, DevOps and cloud infrastructure, and low-level systems programming.",
    "I care about the parts of a system nobody sees: queue depth, cache hit rates, index layout, failure modes, and what happens at 3 a.m. when a sensor starts sending garbage.",
  ],
  offline: [
    { label: "TREKS", value: "Sahyadri ranges" },
    { label: "RIDES", value: "Long-distance motorcycling across Maharashtra" },
    { label: "PHOTO", value: "Landscape photography, edited in Lightroom" },
  ],
};

export const certification: Certification = {
  title: "AWS Cloud Technology Consultant Professional Certificate",
  issuer: "Amazon Web Services via Coursera",
  completed: "October 2026",
  courseCount: 9,
  coverage: [
    "Cloud architecture",
    "Python on AWS",
    "DevOps",
    "Containerization",
    "Database analytics",
    "Well-Architected Framework",
  ],
  verifyUrl: AWS_VERIFY_URL,
};

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: ["C", "C++", "Go", "Python", "Java", "TypeScript", "JavaScript", "SQL", "PHP"],
  },
  {
    label: "Backend & Distributed",
    items: [
      "FastAPI",
      "Node.js",
      "Express",
      "Spring Boot",
      "Django",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "WebSockets",
      "MQTT",
      "CAN",
    ],
  },
  {
    label: "Cloud, DevOps & Infra",
    items: ["Docker", "Nginx", "AWS (S3, IAM, IoT Core)", "Cloudflare", "Linux Administration"],
  },
  {
    label: "Frontend & Applied ML",
    items: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Flutter",
      "PyTorch",
      "Hugging Face (PEFT/QLoRA)",
      "Scikit-learn",
      "Qdrant",
    ],
  },
];

export const inquiryTypes = ["Internship", "Freelance Project", "Research / Collaboration"] as const;
export type InquiryType = (typeof inquiryTypes)[number];

/** Responses for the hero mini-API playground. */
export const apiRoutes: Record<"status" | "vibe" | "stack", { path: string; body: unknown }> = {
  status: {
    path: "/status",
    body: {
      status: "open_to_work",
      roles: ["backend_intern", "systems_intern", "freelance"],
      location: "Pune / Mumbai, IN",
      timezone: "IST (UTC+05:30)",
      education: "B.Tech Computer Engineering, VIT Pune",
      preferred_contact: "#contact",
    },
  },
  vibe: {
    path: "/vibe",
    body: {
      mode: "shipping",
      current_task: "chasing a race condition",
      editor_theme: "dark, obviously",
      weekend: { trek: "Sahyadri", ride: "highway miles", camera: "always packed" },
      opinions: ["p99 > average", "logs are a product", "boring tech wins"],
    },
  },
  stack: {
    path: "/stack",
    body: {
      systems: ["C", "C++", "Go"],
      backend: ["FastAPI", "Node.js", "Spring Boot", "PostgreSQL", "Redis"],
      transport: ["REST", "WebSockets", "MQTT", "CAN"],
      infra: ["Docker", "Nginx", "AWS", "Cloudflare", "Linux"],
      ml: ["PyTorch", "Hugging Face PEFT/QLoRA", "Qdrant"],
    },
  },
};
