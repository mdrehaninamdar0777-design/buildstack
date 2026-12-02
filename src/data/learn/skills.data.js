export const CONTENT_STATUS = {
  PUBLISHED: "published",
  DRAFT: "draft",
};

/**
 * Legacy or variant slug aliases mapped to canonical skill slugs.
 * Preserves backward compatibility with existing bookmarks, quizzes,
 * practice questions, resources, and external URLs.
 */
export const SKILL_SLUG_ALIASES = {
  "node-js": "nodejs",
  "next-js": "nextjs",
  "express-js": "expressjs",
  reactjs: "react",
  "react-js": "react",
  "git-github": "git",
  github: "git",
  "c++": "cpp",
  cplusplus: "cpp",
  tailwind: "tailwind-css",
  tailwindcss: "tailwind-css",
  dsa: "data-structures-algorithms",
  oop: "object-oriented-programming",
  "ai-math": "mathematics-for-ai",
  ml: "machine-learning",
  dl: "deep-learning",
  genai: "generative-ai",
};

export function resolveSkillSlug(rawSlug) {
  if (!rawSlug) return "";
  const normalized = String(rawSlug).trim().toLowerCase();
  return SKILL_SLUG_ALIASES[normalized] || normalized;
}

export function getSkillSlugVariants(rawSlug) {
  const canonical = resolveSkillSlug(rawSlug);
  if (!canonical) return [];
  const variants = new Set([canonical]);
  for (const [alias, target] of Object.entries(SKILL_SLUG_ALIASES)) {
    if (target === canonical) {
      variants.add(alias);
    }
  }
  return Array.from(variants);
}

export const skills = [
  // ── Web Development (12) ──────────────────────────────────────────────────
  {
    id: "html",
    slug: "html",
    name: "HTML",
    status: CONTENT_STATUS.PUBLISHED,
    domains: ["web-development"],
    domainSections: { "web-development": "Frontend" },
    category: "Frontend",
    level: "Beginner",
    description:
      "Structure modern web pages using semantic HTML5 elements, forms, and accessible markup.",
    overview:
      "Learn semantic HTML5 document structure, media elements, forms, validation attributes, and accessibility best practices.",
    lessons: 24,
    duration: "8–10 hours",
    progress: 0,
    icon: "HTML",
  },
  {
    id: "css",
    slug: "css",
    name: "CSS",
    status: CONTENT_STATUS.PUBLISHED,
    domains: ["web-development"],
    domainSections: { "web-development": "Frontend" },
    category: "Frontend",
    level: "Beginner",
    description:
      "Master layouts, Flexbox, CSS Grid, responsive design, and modern styling techniques.",
    overview:
      "Build responsive interfaces using the CSS box model, Flexbox, Grid, custom properties, transitions, and media queries.",
    lessons: 30,
    duration: "10–12 hours",
    progress: 0,
    icon: "CSS",
  },
  {
    id: "javascript",
    slug: "javascript",
    name: "JavaScript",
    status: CONTENT_STATUS.PUBLISHED,
    domains: ["web-development", "software-development"],
    domainSections: {
      "web-development": "Frontend",
      "software-development": "Languages",
    },
    category: "Frontend",
    level: "Beginner",
    description:
      "Build strong JavaScript fundamentals including ES6+, DOM manipulation, and asynchronous programming.",
    overview:
      "Master closures, prototypes, promises, async/await, array methods, and browser/runtime execution models.",
    lessons: 42,
    duration: "16–20 hours",
    progress: 0,
    icon: "JavaScript",
  },
  {
    id: "typescript",
    slug: "typescript",
    name: "TypeScript",
    status: CONTENT_STATUS.PUBLISHED,
    domains: ["web-development"],
    domainSections: { "web-development": "Frontend" },
    category: "Frontend",
    level: "Intermediate",
    description:
      "Add static type safety, interfaces, generics, and scalable architecture to JavaScript applications.",
    overview:
      "Learn TypeScript types, interfaces, union/intersection types, generics, type narrowing, and tsconfig workflows.",
    lessons: 32,
    duration: "12–16 hours",
    progress: 0,
    icon: "TypeScript",
  },
  {
    id: "react",
    slug: "react",
    name: "React.js",
    status: CONTENT_STATUS.PUBLISHED,
    domains: ["web-development"],
    domainSections: { "web-development": "Frontend" },
    category: "Frontend",
    level: "Intermediate",
    description:
      "Build interactive component-based user interfaces using React hooks, state, and context.",
    overview:
      "Learn the core concepts of React from the ground up and build real-world component-driven applications.",
    prerequisites: [
      "Basic HTML, CSS & JavaScript",
      "ES6+ JavaScript",
      "Understanding of the DOM",
    ],
    outcomes: [
      "Build interactive UIs with React",
      "Understand components & props",
      "Manage state and side effects with Hooks",
      "Share global state using Context API",
    ],
    lessons: 48,
    duration: "20–25 hours",
    progress: 0,
    icon: "React",
  },
  {
    id: "nextjs",
    slug: "nextjs",
    name: "Next.js",
    status: CONTENT_STATUS.PUBLISHED,
    domains: ["web-development"],
    domainSections: { "web-development": "Frontend" },
    category: "Frontend",
    level: "Intermediate",
    description:
      "Build production-ready full-stack React applications with Next.js App Router, SSR, and routing.",
    overview:
      "Master App Router conventions, Server and Client Components, data fetching, dynamic routes, and production builds.",
    lessons: 36,
    duration: "15–18 hours",
    progress: 0,
    icon: "Next.js",
  },
  {
    id: "tailwind-css",
    slug: "tailwind-css",
    name: "Tailwind CSS",
    status: CONTENT_STATUS.PUBLISHED,
    domains: ["web-development"],
    domainSections: { "web-development": "Frontend" },
    category: "Frontend",
    level: "Beginner",
    description:
      "Design responsive, themeable interfaces rapidly using Tailwind CSS utility classes.",
    overview:
      "Learn utility-first styling, responsive breakpoints, dark mode tokens, state variants, and component composition.",
    lessons: 20,
    duration: "6–8 hours",
    progress: 0,
    icon: "Tailwind CSS",
  },
  {
    id: "nodejs",
    slug: "nodejs",
    name: "Node.js",
    status: CONTENT_STATUS.PUBLISHED,
    domains: ["web-development"],
    domainSections: { "web-development": "Backend" },
    category: "Backend Development",
    level: "Intermediate",
    description:
      "Learn server-side JavaScript, the event loop, streams, and scalable backend services.",
    overview:
      "Understand Node.js runtime architecture, asynchronous I/O, modules, file system APIs, and environment configuration.",
    lessons: 40,
    duration: "18–22 hours",
    progress: 0,
    icon: "Node.js",
  },
  {
    id: "expressjs",
    slug: "expressjs",
    name: "Express.js",
    status: CONTENT_STATUS.PUBLISHED,
    domains: ["web-development"],
    domainSections: { "web-development": "Backend" },
    category: "Backend Development",
    level: "Intermediate",
    description:
      "Build REST APIs, middleware pipelines, authentication, and backend services using Express.js.",
    overview:
      "Design modular Express routers, request validation, error-handling middleware, and secure REST endpoints.",
    lessons: 28,
    duration: "10–14 hours",
    progress: 0,
    icon: "Express.js",
  },
  {
    id: "mongodb",
    slug: "mongodb",
    name: "MongoDB",
    status: CONTENT_STATUS.PUBLISHED,
    domains: ["web-development"],
    domainSections: { "web-development": "Database" },
    category: "Database",
    level: "Beginner",
    description:
      "Learn document databases, CRUD queries, indexing, aggregation pipelines, and Mongoose schemas.",
    overview:
      "Model NoSQL collections, write efficient queries, enforce schema validation, and optimize indexes in MongoDB.",
    lessons: 26,
    duration: "10–12 hours",
    progress: 0,
    icon: "MongoDB",
  },
  {
    id: "sql",
    slug: "sql",
    name: "SQL",
    status: CONTENT_STATUS.PUBLISHED,
    domains: ["web-development", "data-science"],
    domainSections: {
      "web-development": "Database",
      "data-science": "Data & Analytics",
    },
    category: "Database",
    level: "Beginner",
    description:
      "Query, join, aggregate, and model relational databases using structured query language (SQL).",
    overview:
      "Master SELECT queries, JOINs, GROUP BY aggregations, subqueries, window functions, and relational schema design.",
    lessons: 28,
    duration: "10–14 hours",
    progress: 0,
    icon: "SQL",
  },
  {
    id: "git",
    slug: "git",
    name: "Git & GitHub",
    status: CONTENT_STATUS.PUBLISHED,
    domains: ["web-development", "software-development"],
    domainSections: {
      "web-development": "Tools",
      "software-development": "Tools",
    },
    category: "Developer Tools",
    level: "Beginner",
    description:
      "Master version control, branching, pull requests, and collaborative workflows with Git & GitHub.",
    overview:
      "Learn commits, branching, merging, rebasing, resolving merge conflicts, and managing remote repositories on GitHub.",
    lessons: 20,
    duration: "6–8 hours",
    progress: 0,
    icon: "Git",
  },

  // ── Software Development (additional 6 unique; JS & Git shared above) ───────
  {
    id: "c",
    slug: "c",
    name: "C",
    status: CONTENT_STATUS.PUBLISHED,
    domains: ["software-development"],
    domainSections: { "software-development": "Languages" },
    category: "Software Development",
    level: "Beginner",
    description:
      "Understand low-level programming, memory management, pointers, and structured C fundamentals.",
    overview:
      "Learn C syntax, arrays, pointers, dynamic memory allocation, structs, and file I/O from the ground up.",
    lessons: 30,
    duration: "14–18 hours",
    progress: 0,
    icon: "C",
  },
  {
    id: "cpp",
    slug: "cpp",
    name: "C++",
    status: CONTENT_STATUS.PUBLISHED,
    domains: ["software-development"],
    domainSections: { "software-development": "Languages" },
    category: "Software Development",
    level: "Intermediate",
    description:
      "Build high-performance software using modern C++, STL containers, and memory-safe patterns.",
    overview:
      "Master C++ classes, templates, Standard Template Library (STL), references, smart pointers, and competitive coding patterns.",
    lessons: 36,
    duration: "16–20 hours",
    progress: 0,
    icon: "C++",
  },
  {
    id: "java",
    slug: "java",
    name: "Java",
    status: CONTENT_STATUS.PUBLISHED,
    domains: ["software-development"],
    domainSections: { "software-development": "Languages" },
    category: "Software Development",
    level: "Beginner",
    description:
      "Build object-oriented, cross-platform software applications with Java and the JVM ecosystem.",
    overview:
      "Learn Java types, collections framework, exception handling, streams, and clean object-oriented design.",
    lessons: 38,
    duration: "16–22 hours",
    progress: 0,
    icon: "Java",
  },
  {
    id: "python",
    slug: "python",
    name: "Python",
    status: CONTENT_STATUS.PUBLISHED,
    domains: ["software-development", "artificial-intelligence", "data-science"],
    domainSections: {
      "software-development": "Languages",
      "artificial-intelligence": "Foundations",
      "data-science": "Foundations",
    },
    category: "Software Development",
    level: "Beginner",
    description:
      "Learn Python programming from core syntax to automation, AI, and data science workflows.",
    overview:
      "Master Python data structures, functions, modules, virtual environments, file handling, and OOP.",
    lessons: 45,
    duration: "18–24 hours",
    progress: 0,
    icon: "Python",
  },
  {
    id: "data-structures-algorithms",
    slug: "data-structures-algorithms",
    name: "Data Structures & Algorithms",
    status: CONTENT_STATUS.PUBLISHED,
    domains: ["software-development"],
    domainSections: { "software-development": "Core CS" },
    category: "Software Development",
    level: "Intermediate",
    description:
      "Master arrays, trees, graphs, dynamic programming, and time/space complexity analysis.",
    overview:
      "Develop problem-solving fluency across recursion, sorting, searching, linked lists, stacks, queues, trees, and graphs.",
    lessons: 50,
    duration: "25–35 hours",
    progress: 0,
    icon: "Data Structures & Algorithms",
  },
  {
    id: "object-oriented-programming",
    slug: "object-oriented-programming",
    name: "Object-Oriented Programming",
    status: CONTENT_STATUS.PUBLISHED,
    domains: ["software-development"],
    domainSections: { "software-development": "Core CS" },
    category: "Software Development",
    level: "Beginner",
    description:
      "Design maintainable software using encapsulation, inheritance, polymorphism, and abstraction.",
    overview:
      "Apply core OOP principles, SOLID design guidelines, and UML modeling to structure modular software systems.",
    lessons: 22,
    duration: "8–12 hours",
    progress: 0,
    icon: "Object-Oriented Programming",
  },

  // ── Artificial Intelligence (additional 5 unique; Python shared above) ────
  {
    id: "mathematics-for-ai",
    slug: "mathematics-for-ai",
    name: "Mathematics for AI",
    status: CONTENT_STATUS.PUBLISHED,
    domains: ["artificial-intelligence"],
    domainSections: { "artificial-intelligence": "Foundations" },
    category: "Artificial Intelligence",
    level: "Intermediate",
    description:
      "Build intuition for linear algebra, multivariable calculus, probability, and optimization in AI.",
    overview:
      "Understand vectors, matrices, eigenvalues, gradients, chain rule, and probability distributions used in ML/DL.",
    lessons: 28,
    duration: "14–18 hours",
    progress: 0,
    icon: "Mathematics for AI",
  },
  {
    id: "machine-learning",
    slug: "machine-learning",
    name: "Machine Learning",
    status: CONTENT_STATUS.PUBLISHED,
    domains: ["artificial-intelligence", "data-science"],
    domainSections: {
      "artificial-intelligence": "AI & ML",
      "data-science": "AI & ML",
    },
    category: "Artificial Intelligence",
    level: "Intermediate",
    description:
      "Train, evaluate, and tune supervised and unsupervised machine learning models.",
    overview:
      "Cover regression, classification, decision trees, clustering, cross-validation, feature engineering, and model evaluation.",
    lessons: 40,
    duration: "20–25 hours",
    progress: 0,
    icon: "Machine Learning",
  },
  {
    id: "deep-learning",
    slug: "deep-learning",
    name: "Deep Learning",
    status: CONTENT_STATUS.PUBLISHED,
    domains: ["artificial-intelligence"],
    domainSections: { "artificial-intelligence": "AI & ML" },
    category: "Artificial Intelligence",
    level: "Advanced",
    description:
      "Architect neural networks, CNNs, RNNs, and transformers using backpropagation and regularization.",
    overview:
      "Learn multi-layer perceptrons, activation functions, convolutional networks, sequence models, and attention mechanisms.",
    lessons: 36,
    duration: "20–28 hours",
    progress: 0,
    icon: "Deep Learning",
  },
  {
    id: "tensorflow",
    slug: "tensorflow",
    name: "TensorFlow",
    status: CONTENT_STATUS.PUBLISHED,
    domains: ["artificial-intelligence"],
    domainSections: { "artificial-intelligence": "Frameworks" },
    category: "Artificial Intelligence",
    level: "Intermediate",
    description:
      "Build, train, and deploy deep learning models with TensorFlow and the Keras API.",
    overview:
      "Work with tensors, tf.data pipelines, Keras Sequential/Functional models, callbacks, and model export.",
    lessons: 24,
    duration: "12–16 hours",
    progress: 0,
    icon: "TensorFlow",
  },
  {
    id: "generative-ai",
    slug: "generative-ai",
    name: "Generative AI",
    status: CONTENT_STATUS.PUBLISHED,
    domains: ["artificial-intelligence"],
    domainSections: { "artificial-intelligence": "AI & ML" },
    category: "Artificial Intelligence",
    level: "Intermediate",
    description:
      "Explore LLMs, prompt engineering, embeddings, retrieval-augmented generation (RAG), and AI agents.",
    overview:
      "Learn foundation model concepts, structured outputs, vector search, RAG workflows, and responsible AI evaluation.",
    lessons: 26,
    duration: "12–16 hours",
    progress: 0,
    icon: "Generative AI",
  },

  // ── Data Science (additional 4 unique; Python, SQL, ML shared above) ──────
  {
    id: "numpy",
    slug: "numpy",
    name: "NumPy",
    status: CONTENT_STATUS.PUBLISHED,
    domains: ["data-science"],
    domainSections: { "data-science": "Libraries" },
    category: "Data Science",
    level: "Beginner",
    description:
      "Perform fast vectorized numerical computing, matrix operations, and array broadcasting in Python.",
    overview:
      "Master N-dimensional arrays, indexing, slicing, broadcasting, linear algebra routines, and performance optimization.",
    lessons: 18,
    duration: "6–8 hours",
    progress: 0,
    icon: "NumPy",
  },
  {
    id: "pandas",
    slug: "pandas",
    name: "Pandas",
    status: CONTENT_STATUS.PUBLISHED,
    domains: ["data-science"],
    domainSections: { "data-science": "Libraries" },
    category: "Data Science",
    level: "Beginner",
    description:
      "Clean, transform, merge, and analyze tabular datasets with Pandas Series and DataFrames.",
    overview:
      "Learn data ingestion, missing-value handling, groupby aggregations, pivoting, and time-series manipulation.",
    lessons: 24,
    duration: "10–12 hours",
    progress: 0,
    icon: "Pandas",
  },
  {
    id: "matplotlib",
    slug: "matplotlib",
    name: "Matplotlib",
    status: CONTENT_STATUS.PUBLISHED,
    domains: ["data-science"],
    domainSections: { "data-science": "Visualization" },
    category: "Data Science",
    level: "Beginner",
    description:
      "Create publication-ready charts, subplots, and exploratory data visualizations in Python.",
    overview:
      "Build line, bar, scatter, histogram, and multi-panel figures with customized styling and annotations.",
    lessons: 16,
    duration: "5–7 hours",
    progress: 0,
    icon: "Matplotlib",
  },
  {
    id: "statistics",
    slug: "statistics",
    name: "Statistics",
    status: CONTENT_STATUS.PUBLISHED,
    domains: ["data-science"],
    domainSections: { "data-science": "Foundations" },
    category: "Data Science",
    level: "Beginner",
    description:
      "Apply descriptive statistics, probability distributions, hypothesis testing, and A/B analysis.",
    overview:
      "Understand mean/variance, sampling, confidence intervals, p-values, correlation, and statistical inference.",
    lessons: 24,
    duration: "10–14 hours",
    progress: 0,
    icon: "Statistics",
  },

  // ── Draft / Deferred Skills (hidden from public catalog) ──────────────────
  {
    id: "docker",
    slug: "docker",
    name: "Docker",
    status: CONTENT_STATUS.DRAFT,
    domains: [],
    domainSections: {},
    category: "DevOps",
    level: "Beginner",
    description:
      "Learn containers, images, Dockerfiles, and modern deployment workflows.",
    overview:
      "Package applications into portable containers using Dockerfiles, images, volumes, and Docker Compose.",
    lessons: 22,
    duration: "8–10 hours",
    progress: 0,
    icon: "Docker",
  },
];

export function getPublishedSkills() {
  return skills.filter((s) => s.status === CONTENT_STATUS.PUBLISHED);
}

export function getSkillBySlug(rawSlug, { includeDraft = false } = {}) {
  const canonical = resolveSkillSlug(rawSlug);
  return skills.find(
    (s) =>
      s.slug === canonical &&
      (includeDraft || s.status === CONTENT_STATUS.PUBLISHED)
  );
}

export function getSkillsByDomain(domainSlug, { includeDraft = false } = {}) {
  return skills.filter(
    (s) =>
      (includeDraft || s.status === CONTENT_STATUS.PUBLISHED) &&
      Array.isArray(s.domains) &&
      s.domains.includes(domainSlug)
  );
}
