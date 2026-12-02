import {
  Globe,
  Code2,
  Brain,
  BarChart3,
  Cloud,
  ShieldCheck,
  Smartphone,
  Gamepad2,
  Infinity as InfinityIcon,
  Box,
  Palette,
  Cpu,
} from "lucide-react";
import { CONTENT_STATUS, getSkillsByDomain } from "./skills.data.js";
import { getRoadmapsByCategory } from "./roadmaps.data.js";

const rawDomains = [
  // ── Published Domains (4) ─────────────────────────────────────────────────
  {
    id: "web-development",
    slug: "web-development",
    title: "Web Development",
    status: CONTENT_STATUS.PUBLISHED,
    description: "Build modern websites, APIs, and full-stack web applications.",
    difficulty: "Beginner to Advanced",
    duration: "6 – 12 Months",
    icon: Globe,
    iconClassName: "bg-blue-500",
  },
  {
    id: "software-development",
    slug: "software-development",
    title: "Software Development",
    status: CONTENT_STATUS.PUBLISHED,
    description: "Master core programming languages, DSA, and OOP foundations.",
    difficulty: "Beginner to Advanced",
    duration: "6 – 12 Months",
    icon: Code2,
    iconClassName: "bg-green-500",
  },
  {
    id: "artificial-intelligence",
    slug: "artificial-intelligence",
    title: "Artificial Intelligence",
    status: CONTENT_STATUS.PUBLISHED,
    description: "Explore AI, machine learning, deep learning, and generative AI.",
    difficulty: "Intermediate to Advanced",
    duration: "8 – 12 Months",
    icon: Brain,
    iconClassName: "bg-purple-500",
  },
  {
    id: "data-science",
    slug: "data-science",
    title: "Data Science",
    status: CONTENT_STATUS.PUBLISHED,
    description: "Analyze data, apply statistics, and build predictive models.",
    difficulty: "Intermediate to Advanced",
    duration: "8 – 12 Months",
    icon: BarChart3,
    iconClassName: "bg-orange-500",
  },

  // ── Draft / Deferred Domains (8 — hidden from public catalog) ─────────────
  {
    id: "cloud-computing",
    slug: "cloud-computing",
    title: "Cloud Computing",
    status: CONTENT_STATUS.DRAFT,
    description: "Learn cloud platforms and infrastructure.",
    difficulty: "Beginner to Advanced",
    duration: "6 – 10 Months",
    icon: Cloud,
    iconClassName: "bg-blue-500",
  },
  {
    id: "cyber-security",
    slug: "cyber-security",
    title: "Cyber Security",
    status: CONTENT_STATUS.DRAFT,
    description: "Protect systems and understand security.",
    difficulty: "Beginner to Advanced",
    duration: "6 – 10 Months",
    icon: ShieldCheck,
    iconClassName: "bg-green-500",
  },
  {
    id: "mobile-development",
    slug: "mobile-development",
    title: "Mobile Development",
    status: CONTENT_STATUS.DRAFT,
    description: "Build mobile apps for Android and iOS.",
    difficulty: "Beginner to Advanced",
    duration: "6 – 10 Months",
    icon: Smartphone,
    iconClassName: "bg-purple-500",
  },
  {
    id: "game-development",
    slug: "game-development",
    title: "Game Development",
    status: CONTENT_STATUS.DRAFT,
    description: "Create interactive games and experiences.",
    difficulty: "Beginner to Advanced",
    duration: "6 – 12 Months",
    icon: Gamepad2,
    iconClassName: "bg-rose-500",
  },
  {
    id: "devops",
    slug: "devops",
    title: "DevOps",
    status: CONTENT_STATUS.DRAFT,
    description: "Automate, deploy and monitor applications.",
    difficulty: "Intermediate to Advanced",
    duration: "6 – 10 Months",
    icon: InfinityIcon,
    iconClassName: "bg-blue-500",
  },
  {
    id: "blockchain",
    slug: "blockchain",
    title: "Blockchain",
    status: CONTENT_STATUS.DRAFT,
    description: "Learn blockchain and decentralized apps.",
    difficulty: "Intermediate to Advanced",
    duration: "6 – 10 Months",
    icon: Box,
    iconClassName: "bg-amber-500",
  },
  {
    id: "ui-ux-design",
    slug: "ui-ux-design",
    title: "UI/UX Design",
    status: CONTENT_STATUS.DRAFT,
    description: "Design beautiful and user-friendly interfaces.",
    difficulty: "Beginner to Advanced",
    duration: "4 – 8 Months",
    icon: Palette,
    iconClassName: "bg-rose-500",
  },
  {
    id: "computer-science",
    slug: "computer-science",
    title: "Computer Science",
    status: CONTENT_STATUS.DRAFT,
    description: "Core CS concepts and fundamental theories.",
    difficulty: "Beginner to Advanced",
    duration: "8 – 12 Months",
    icon: Cpu,
    iconClassName: "bg-cyan-500",
  },
];

// Counts are calculated dynamically from the unified skills and roadmaps catalogs.
export const domains = rawDomains.map((domain) => ({
  ...domain,
  technologies: getSkillsByDomain(domain.slug).length,
  roadmaps: getRoadmapsByCategory(domain.title).length,
}));

export function getPublishedDomains() {
  return domains.filter((d) => d.status === CONTENT_STATUS.PUBLISHED);
}

export function getDomainBySlug(slug, { includeDraft = false } = {}) {
  const normalized = String(slug || "").trim().toLowerCase();
  return domains.find(
    (d) =>
      d.slug === normalized &&
      (includeDraft || d.status === CONTENT_STATUS.PUBLISHED)
  );
}

/**
 * Derives technology cards for a domain directly from the unified skills catalog.
 */
export function getDomainTechnologies(domainSlug, { includeDraft = false } = {}) {
  return getSkillsByDomain(domainSlug, { includeDraft }).map((skill) => ({
    id: skill.slug,
    slug: skill.slug,
    name: skill.name,
    category: skill.domainSections?.[domainSlug] || skill.category,
    difficulty: skill.level,
    icon: skill.icon || skill.name,
  }));
}
