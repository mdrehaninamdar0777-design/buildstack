import { CONTENT_STATUS } from "./skills.data.js";
import { getRoadmapMetrics } from "./roadmapCurricula.data.js";

export const ROADMAP_SLUG_ALIASES = {
  "ai-ml-engineer": "ai-engineer",
  "ai-and-ml-engineer": "ai-engineer",
};

export function resolveRoadmapSlug(rawSlug) {
  if (!rawSlug) return "";
  const normalized = String(rawSlug).trim().toLowerCase();
  return ROADMAP_SLUG_ALIASES[normalized] || normalized;
}

const rawRoadmaps = [
  // ── Initial Published Roadmaps (6) ────────────────────────────────────────
  {
    id: "frontend-developer",
    slug: "frontend-developer",
    title: "Frontend Developer",
    status: CONTENT_STATUS.PUBLISHED,
    level: "Beginner to Advanced",
    category: "Web Development",
    description:
      "Learn to build modern and responsive websites and web applications.",
    duration: "6 – 8 Months",
    resources: "Curated Docs & Videos",
    popularity: 98,
    skillSlugs: [
      "html",
      "css",
      "javascript",
      "typescript",
      "react",
      "nextjs",
      "tailwind-css",
      "git",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "backend-developer",
    slug: "backend-developer",
    title: "Backend Developer",
    status: CONTENT_STATUS.PUBLISHED,
    level: "Beginner to Advanced",
    category: "Web Development",
    description:
      "Master server-side development, databases, APIs and backend architecture.",
    duration: "6 – 9 Months",
    resources: "Curated Docs & Videos",
    popularity: 96,
    skillSlugs: ["javascript", "nodejs", "expressjs", "mongodb", "sql", "git"],
    technologies: ["JavaScript", "Node.js", "MongoDB"],
  },
  {
    id: "full-stack-developer",
    slug: "full-stack-developer",
    title: "Full Stack Developer",
    status: CONTENT_STATUS.PUBLISHED,
    level: "Beginner to Advanced",
    category: "Web Development",
    description:
      "Become a full stack developer by learning frontend and backend technologies.",
    duration: "9 – 12 Months",
    resources: "Curated Docs & Videos",
    popularity: 99,
    skillSlugs: [
      "html",
      "css",
      "javascript",
      "typescript",
      "react",
      "nextjs",
      "tailwind-css",
      "nodejs",
      "expressjs",
      "mongodb",
      "sql",
      "git",
    ],
    technologies: ["JavaScript", "Node.js", "MongoDB", "React"],
  },
  {
    id: "software-developer",
    slug: "software-developer",
    title: "Software Developer",
    status: CONTENT_STATUS.PUBLISHED,
    level: "Beginner to Advanced",
    category: "Software Development",
    description:
      "Build strong programming, data structures, OOP and software engineering fundamentals.",
    duration: "8 – 12 Months",
    resources: "Curated Docs & Videos",
    popularity: 94,
    skillSlugs: [
      "c",
      "cpp",
      "java",
      "python",
      "javascript",
      "data-structures-algorithms",
      "object-oriented-programming",
      "git",
    ],
    technologies: ["Java", "Python", "Git"],
  },
  {
    id: "ai-engineer",
    slug: "ai-engineer",
    title: "AI / ML Engineer",
    status: CONTENT_STATUS.PUBLISHED,
    level: "Intermediate to Advanced",
    category: "Artificial Intelligence",
    description:
      "Build intelligent systems using mathematics, machine learning, deep learning and generative AI.",
    duration: "8 – 12 Months",
    resources: "Curated Docs & Videos",
    popularity: 95,
    skillSlugs: [
      "python",
      "mathematics-for-ai",
      "machine-learning",
      "deep-learning",
      "tensorflow",
      "generative-ai",
    ],
    technologies: ["Python", "Machine Learning", "TensorFlow"],
  },
  {
    id: "data-scientist",
    slug: "data-scientist",
    title: "Data Scientist",
    status: CONTENT_STATUS.PUBLISHED,
    level: "Intermediate to Advanced",
    category: "Data Science",
    description:
      "Analyze data, apply statistics, build predictive models and visualize insights.",
    duration: "8 – 12 Months",
    resources: "Curated Docs & Videos",
    popularity: 89,
    skillSlugs: [
      "python",
      "sql",
      "numpy",
      "pandas",
      "matplotlib",
      "statistics",
      "machine-learning",
    ],
    technologies: ["Python", "Pandas", "SQL"],
  },

  // ── Draft / Deferred Roadmaps (hidden from public catalog) ────────────────
  {
    id: "devops-engineer",
    slug: "devops-engineer",
    title: "DevOps Engineer",
    status: CONTENT_STATUS.DRAFT,
    level: "Intermediate to Advanced",
    category: "DevOps",
    description:
      "Learn DevOps tools, CI/CD, containerization, cloud and infrastructure.",
    duration: "6 – 10 Months",
    resources: "Coming Soon",
    popularity: 91,
    skillSlugs: [],
    technologies: ["AWS", "Docker", "Kubernetes"],
  },
  {
    id: "android-developer",
    slug: "android-developer",
    title: "Android Developer",
    status: CONTENT_STATUS.DRAFT,
    level: "Beginner to Advanced",
    category: "Mobile Development",
    description:
      "Build modern and high-quality Android applications from scratch.",
    duration: "6 – 9 Months",
    resources: "Coming Soon",
    popularity: 87,
    skillSlugs: [],
    technologies: ["Kotlin", "Java", "Android"],
  },
  {
    id: "data-engineer",
    slug: "data-engineer",
    title: "Data Engineer",
    status: CONTENT_STATUS.DRAFT,
    level: "Intermediate to Advanced",
    category: "Data Science",
    description:
      "Design data pipelines, warehouses and build scalable data systems.",
    duration: "7 – 10 Months",
    resources: "Coming Soon",
    popularity: 84,
    skillSlugs: [],
    technologies: ["SQL", "dbt", "Snowflake"],
  },
  {
    id: "cyber-security",
    slug: "cyber-security",
    title: "Cyber Security Engineer",
    status: CONTENT_STATUS.DRAFT,
    level: "Beginner to Advanced",
    category: "Cyber Security",
    description:
      "Learn security fundamentals, networking, ethical hacking and system protection.",
    duration: "7 – 10 Months",
    resources: "Coming Soon",
    popularity: 88,
    skillSlugs: [],
    technologies: ["Linux", "Networking", "Security"],
  },
  {
    id: "machine-learning-engineer",
    slug: "machine-learning-engineer",
    title: "Machine Learning Engineer",
    status: CONTENT_STATUS.DRAFT,
    level: "Intermediate to Advanced",
    category: "Artificial Intelligence",
    description:
      "Build and deploy machine learning models for real-world applications.",
    duration: "8 – 12 Months",
    resources: "Coming Soon",
    popularity: 93,
    skillSlugs: [],
    technologies: ["Python", "Scikit-learn", "PyTorch"],
  },
  {
    id: "cloud-engineer",
    slug: "cloud-engineer",
    title: "Cloud Engineer",
    status: CONTENT_STATUS.DRAFT,
    level: "Intermediate to Advanced",
    category: "Cloud Computing",
    description:
      "Learn cloud infrastructure, deployment, networking and scalable systems.",
    duration: "6 – 10 Months",
    resources: "Coming Soon",
    popularity: 86,
    skillSlugs: [],
    technologies: ["AWS", "Azure", "Docker"],
  },
];

export const roadmaps = rawRoadmaps.map((roadmap) => {
  const metrics = getRoadmapMetrics(roadmap.slug);
  const hasCurriculum = metrics.modulesCount > 0;

  return {
    ...roadmap,
    skillSlugs: hasCurriculum ? metrics.skillSlugs : roadmap.skillSlugs,
    skills: hasCurriculum ? metrics.skillSlugs.length : roadmap.skillSlugs.length,
    modulesCount: metrics.modulesCount,
    lessonsCount: metrics.lessonsCount,
    totalMinutes: metrics.totalMinutes,
    duration: hasCurriculum ? metrics.durationLabel : roadmap.duration,
    resources: hasCurriculum
      ? `${metrics.modulesCount} Stages • ${metrics.lessonsCount} Lessons`
      : roadmap.resources,
  };
});

export function getPublishedRoadmaps() {
  return roadmaps.filter((r) => r.status === CONTENT_STATUS.PUBLISHED);
}

export function getRoadmapBySlug(rawSlug, { includeDraft = false } = {}) {
  const canonical = resolveRoadmapSlug(rawSlug);
  return roadmaps.find(
    (r) =>
      r.slug === canonical &&
      (includeDraft || r.status === CONTENT_STATUS.PUBLISHED)
  );
}

export function getRoadmapsByCategory(categoryTitle, { includeDraft = false } = {}) {
  return roadmaps.filter(
    (r) =>
      (includeDraft || r.status === CONTENT_STATUS.PUBLISHED) &&
      r.category === categoryTitle
  );
}
