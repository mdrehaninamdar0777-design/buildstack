/**
 * Dedicated structured curricula for the 6 initial BuildStack V1 roadmaps.
 * Every module and lesson links exclusively to canonical published skills
 * from src/data/learn/skills.data.js.
 */

export const ROADMAP_CURRICULA = {
  "frontend-developer": [
    {
      id: "fe-stage-1",
      title: "Stage 1: HTML & Version Control Foundations",
      description:
        "Build accessible semantic web pages and manage code versions cleanly with Git & GitHub.",
      primarySkillSlug: "html",
      lessons: [
        {
          id: "fe-html-structure",
          legacyIds: ["f-html", "frontend-developer-html"],
          title: "Semantic HTML5 & Document Structure",
          description:
            "Structure pages with header, nav, main, section, article, and footer landmarks for SEO and clarity.",
          objectives: [
            "Write valid HTML5 document outlines",
            "Choose semantic landmarks over generic div containers",
          ],
          duration: "45 mins",
          durationMinutes: 45,
          skillSlug: "html",
        },
        {
          id: "fe-html-forms-a11y",
          title: "Accessible Forms, Inputs & ARIA Basics",
          description:
            "Build validated forms with proper labels, fieldsets, alt attributes, and keyboard-friendly controls.",
          objectives: [
            "Configure native HTML5 input types and validation",
            "Apply alt text, labels, and basic ARIA attributes",
          ],
          duration: "60 mins",
          durationMinutes: 60,
          skillSlug: "html",
        },
        {
          id: "fe-git-workflow",
          legacyIds: ["f-git", "f-gh", "frontend-developer-git"],
          title: "Version Control & GitHub Repositories",
          description:
            "Track changes with commits, create feature branches, and collaborate via pull requests.",
          objectives: [
            "Initialize repositories and stage clean commits",
            "Create branches and resolve basic merge conflicts",
          ],
          duration: "45 mins",
          durationMinutes: 45,
          skillSlug: "git",
        },
      ],
    },
    {
      id: "fe-stage-2",
      title: "Stage 2: Modern CSS & Utility-First Styling",
      description:
        "Design responsive layouts with Flexbox, CSS Grid, and Tailwind CSS.",
      primarySkillSlug: "css",
      lessons: [
        {
          id: "fe-css-layout",
          legacyIds: ["f-css", "frontend-developer-css"],
          title: "Box Model, Flexbox & CSS Grid Layouts",
          description:
            "Control spacing, alignment, and two-dimensional page grids with modern CSS.",
          objectives: [
            "Apply border-box sizing consistently",
            "Build responsive multi-column layouts using Flexbox and Grid",
          ],
          duration: "90 mins",
          durationMinutes: 90,
          skillSlug: "css",
        },
        {
          id: "fe-css-responsive",
          title: "Responsive Breakpoints, Variables & Transitions",
          description:
            "Adapt interfaces across mobile, tablet, and desktop viewports using media queries and CSS custom properties.",
          objectives: [
            "Implement mobile-first responsive stylesheets",
            "Theme surfaces with CSS variables",
          ],
          duration: "60 mins",
          durationMinutes: 60,
          skillSlug: "css",
        },
        {
          id: "fe-tailwind-system",
          legacyIds: ["fw-tailwind", "frontend-developer-tailwind-css"],
          title: "Utility-First UI Systems with Tailwind CSS",
          description:
            "Compose consistent spacing, typography, dark mode, and hover/focus states with Tailwind utilities.",
          objectives: [
            "Style components rapidly using utility classes",
            "Configure responsive and dark-mode variants",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "tailwind-css",
        },
      ],
    },
    {
      id: "fe-stage-3",
      title: "Stage 3: JavaScript & TypeScript Core",
      description:
        "Master interactive browser scripting, async APIs, and static type safety.",
      primarySkillSlug: "javascript",
      lessons: [
        {
          id: "fe-js-fundamentals",
          legacyIds: ["f-js", "frontend-developer-javascript"],
          title: "JavaScript ES6+, Scope & Closures",
          description:
            "Understand block scoping, arrow functions, destructuring, array transforms, and lexical closures.",
          objectives: [
            "Use map, filter, and reduce on collections",
            "Explain closures and lexical scope",
          ],
          duration: "90 mins",
          durationMinutes: 90,
          skillSlug: "javascript",
        },
        {
          id: "fe-js-dom-async",
          title: "DOM Events, Fetch API & Async/Await",
          description:
            "Manipulate the DOM, handle user events, and consume REST APIs with Promises and async/await.",
          objectives: [
            "Handle form and click events cleanly",
            "Fetch remote JSON with try/catch error handling",
          ],
          duration: "90 mins",
          durationMinutes: 90,
          skillSlug: "javascript",
        },
        {
          id: "fe-ts-types",
          legacyIds: ["fw-ts", "frontend-developer-typescript"],
          title: "TypeScript Types, Interfaces & Narrowing",
          description:
            "Catch bugs at compile time with primitives, union types, interfaces, and type guards.",
          objectives: [
            "Annotate component props and API payloads",
            "Use union narrowing to handle nullable values safely",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "typescript",
        },
        {
          id: "fe-ts-generics",
          title: "Generics, Utility Types & Strict Mode",
          description:
            "Write reusable type-safe helpers using generics and built-in Partial/Pick/Omit utilities.",
          objectives: [
            "Create generic functions and response wrappers",
            "Enable and satisfy strict TypeScript compiler checks",
          ],
          duration: "60 mins",
          durationMinutes: 60,
          skillSlug: "typescript",
        },
      ],
    },
    {
      id: "fe-stage-4",
      title: "Stage 4: Component Architecture with React.js",
      description:
        "Build modular, state-driven user interfaces with React components and hooks.",
      primarySkillSlug: "react",
      lessons: [
        {
          id: "fe-react-components",
          legacyIds: ["fw-react", "frontend-developer-react"],
          title: "Components, Props & List Rendering",
          description:
            "Compose reusable JSX components, pass typed props, and render dynamic lists with stable keys.",
          objectives: [
            "Decompose UI into focused components",
            "Render conditional and mapped UI reliably",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "react",
        },
        {
          id: "fe-react-hooks",
          title: "State, Effects & Custom Hooks",
          description:
            "Manage local state with useState, synchronize external effects with useEffect, and extract custom hooks.",
          objectives: [
            "Avoid direct state mutation and stale closures",
            "Clean up subscriptions and async effects properly",
          ],
          duration: "90 mins",
          durationMinutes: 90,
          skillSlug: "react",
        },
        {
          id: "fe-react-context",
          legacyIds: ["sm-context"],
          title: "Context API & Shared UI State",
          description:
            "Share theme, authentication, and profile state across component trees without prop drilling.",
          objectives: [
            "Create and consume React Context providers",
            "Keep context updates scoped and predictable",
          ],
          duration: "60 mins",
          durationMinutes: 60,
          skillSlug: "react",
        },
      ],
    },
    {
      id: "fe-stage-5",
      title: "Stage 5: Production React with Next.js",
      description:
        "Ship fast, SEO-friendly web applications using the Next.js App Router.",
      primarySkillSlug: "nextjs",
      lessons: [
        {
          id: "fe-nextjs-routing",
          legacyIds: ["fw-nextjs", "frontend-developer-nextjs"],
          title: "Next.js App Router, Layouts & Dynamic Routes",
          description:
            "Organize file-based routes, nested layouts, loading states, and client-side Link navigation.",
          objectives: [
            "Structure nested App Router layouts and dynamic [slug] pages",
            "Configure metadata and route navigation",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "nextjs",
        },
        {
          id: "fe-nextjs-rendering",
          title: "Server vs Client Components & Data Fetching",
          description:
            "Understand Server Component boundaries, hydration, and optimized production builds.",
          objectives: [
            "Choose appropriately between Server and Client Components",
            "Eliminate hydration mismatches and optimize static/dynamic routes",
          ],
          duration: "90 mins",
          durationMinutes: 90,
          skillSlug: "nextjs",
        },
      ],
    },
  ],

  "backend-developer": [
    {
      id: "be-stage-1",
      title: "Stage 1: JavaScript Runtime & Git Foundations",
      description:
        "Strengthen asynchronous JavaScript and collaborative Git workflows for server engineering.",
      primarySkillSlug: "javascript",
      lessons: [
        {
          id: "be-js-async",
          legacyIds: ["backend-developer-javascript"],
          title: "Asynchronous JavaScript, Promises & Event Loop",
          description:
            "Master callbacks, Promise chaining, async/await, and non-blocking execution.",
          objectives: [
            "Coordinate concurrent async operations with Promise.all",
            "Handle rejected promises safely",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "javascript",
        },
        {
          id: "be-js-modules",
          title: "ES Modules, Error Handling & JSON Data",
          description:
            "Structure modular server codebases with ESM imports, custom Error classes, and JSON serialization.",
          objectives: [
            "Organize controllers, routes, and utilities as ES modules",
            "Validate and sanitize structured JSON inputs",
          ],
          duration: "60 mins",
          durationMinutes: 60,
          skillSlug: "javascript",
        },
        {
          id: "be-git-collab",
          legacyIds: ["backend-developer-git"],
          title: "Git Branching, Pull Requests & Collaboration",
          description:
            "Use feature branches, clean commit history, and .gitignore rules to protect secrets.",
          objectives: [
            "Exclude .env and credentials from version control",
            "Review and merge pull requests cleanly",
          ],
          duration: "45 mins",
          durationMinutes: 45,
          skillSlug: "git",
        },
      ],
    },
    {
      id: "be-stage-2",
      title: "Stage 2: Server-Side Node.js Architecture",
      description:
        "Understand how Node.js handles I/O, processes, configuration, and HTTP traffic.",
      primarySkillSlug: "nodejs",
      lessons: [
        {
          id: "be-node-core",
          legacyIds: ["b-node", "backend-developer-nodejs"],
          title: "Node.js Event Loop, Streams & Buffers",
          description:
            "Explore libuv non-blocking I/O, readable/writable streams, and binary buffers.",
          objectives: [
            "Explain single-threaded event loop scheduling",
            "Avoid blocking the main thread with synchronous I/O",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "nodejs",
        },
        {
          id: "be-node-fs-env",
          title: "Processes, Environment Config & Secrets",
          description:
            "Manage process.env variables, graceful shutdown signals, and runtime configuration.",
          objectives: [
            "Separate development and production environment config",
            "Handle uncaught errors and clean server shutdown",
          ],
          duration: "60 mins",
          durationMinutes: 60,
          skillSlug: "nodejs",
        },
        {
          id: "be-node-http",
          title: "HTTP Protocol, Methods & Status Codes",
          description:
            "Master GET, POST, PUT, PATCH, DELETE semantics, headers, and 2xx/4xx/5xx status codes.",
          objectives: [
            "Return accurate HTTP status codes for API outcomes",
            "Inspect request headers, query params, and bodies",
          ],
          duration: "60 mins",
          durationMinutes: 60,
          skillSlug: "nodejs",
        },
      ],
    },
    {
      id: "be-stage-3",
      title: "Stage 3: REST APIs & Security with Express.js",
      description:
        "Design clean, authenticated, and validated RESTful APIs using Express.js.",
      primarySkillSlug: "expressjs",
      lessons: [
        {
          id: "be-express-routing",
          legacyIds: ["b-express", "backend-developer-expressjs"],
          title: "Express Routing, Controllers & Input Validation",
          description:
            "Separate route definitions from controller logic and validate incoming payloads.",
          objectives: [
            "Build modular Express Router modules",
            "Reject malformed payloads with 400 validation responses",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "expressjs",
        },
        {
          id: "be-express-middleware",
          title: "Middleware Pipelines, CORS & Error Handling",
          description:
            "Chain request-processing middleware, configure CORS origins, and centralize error responses.",
          objectives: [
            "Write custom Express middleware using next()",
            "Configure safe CORS allowlists and 404/500 handlers",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "expressjs",
        },
        {
          id: "be-express-auth",
          legacyIds: ["b-auth"],
          title: "Token Verification & Data Ownership",
          description:
            "Verify bearer tokens in auth middleware and enforce per-user resource ownership.",
          objectives: [
            "Protect private routes with token-verification middleware",
            "Scope queries and mutations strictly to req.user.uid",
          ],
          duration: "90 mins",
          durationMinutes: 90,
          skillSlug: "expressjs",
        },
      ],
    },
    {
      id: "be-stage-4",
      title: "Stage 4: NoSQL Data Modeling with MongoDB",
      description:
        "Store, query, index, and aggregate application data in MongoDB.",
      primarySkillSlug: "mongodb",
      lessons: [
        {
          id: "be-mongo-crud",
          legacyIds: ["b-mongo", "backend-developer-mongodb"],
          title: "MongoDB Documents, Collections & CRUD",
          description:
            "Perform create, read, update, and delete operations using BSON documents and filters.",
          objectives: [
            "Write atomic updates with $set, $unset, and $push",
            "Use projections to omit sensitive fields",
          ],
          duration: "60 mins",
          durationMinutes: 60,
          skillSlug: "mongodb",
        },
        {
          id: "be-mongo-schemas",
          title: "Schema Design, Validation & Embedded vs Referenced Data",
          description:
            "Choose between embedding subdocuments and referencing collections based on access patterns.",
          objectives: [
            "Define schema constraints, defaults, and enums",
            "Model one-to-many relationships cleanly",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "mongodb",
        },
        {
          id: "be-mongo-indexing",
          title: "Indexing & Aggregation Pipelines",
          description:
            "Accelerate frequent lookups with single/compound indexes and summarize data via aggregations.",
          objectives: [
            "Add indexes on high-cardinality lookup fields",
            "Build $match, $group, and $sort aggregation stages",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "mongodb",
        },
      ],
    },
    {
      id: "be-stage-5",
      title: "Stage 5: Relational Databases with SQL",
      description:
        "Query and model structured relational data using SQL.",
      primarySkillSlug: "sql",
      lessons: [
        {
          id: "be-sql-queries",
          legacyIds: ["backend-developer-sql"],
          title: "Relational Tables, SELECT, Filtering & JOINs",
          description:
            "Retrieve and combine normalized data across tables using INNER and LEFT JOINs.",
          objectives: [
            "Write parameterized SELECT, WHERE, and ORDER BY queries",
            "Combine related tables accurately with JOIN clauses",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "sql",
        },
        {
          id: "be-sql-modeling",
          title: "Constraints, Foreign Keys & Group Aggregations",
          description:
            "Enforce data integrity with primary/foreign keys and summarize rows using GROUP BY and HAVING.",
          objectives: [
            "Design normalized tables with foreign key constraints",
            "Compute summary metrics with COUNT, SUM, and AVG",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "sql",
        },
      ],
    },
  ],

  "full-stack-developer": [
    {
      id: "fs-stage-1",
      title: "Stage 1: Web & Version Control Foundations",
      description:
        "Establish core HTML, responsive CSS, and Git workflow skills for end-to-end delivery.",
      primarySkillSlug: "html",
      lessons: [
        {
          id: "fs-html-semantics",
          legacyIds: ["full-stack-developer-html"],
          title: "Semantic HTML5 & Accessible Forms",
          description:
            "Structure web documents semantically and build accessible user input forms.",
          objectives: [
            "Create clean, accessible markup for web applications",
            "Structure forms with native validation",
          ],
          duration: "60 mins",
          durationMinutes: 60,
          skillSlug: "html",
        },
        {
          id: "fs-css-responsive",
          legacyIds: ["full-stack-developer-css"],
          title: "Responsive Layouts with Flexbox & Grid",
          description:
            "Design fluid page layouts that adapt seamlessly across desktop, tablet, and mobile.",
          objectives: [
            "Build responsive grids and navigation bars",
            "Apply consistent spacing and typography",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "css",
        },
        {
          id: "fs-git-workflow",
          legacyIds: ["full-stack-developer-git"],
          title: "Git Branching & GitHub Workflows",
          description:
            "Manage full-stack monorepos or client/server repositories safely with Git.",
          objectives: [
            "Use branches for isolated feature development",
            "Keep secrets out of Git history",
          ],
          duration: "45 mins",
          durationMinutes: 45,
          skillSlug: "git",
        },
      ],
    },
    {
      id: "fs-stage-2",
      title: "Stage 2: JavaScript & TypeScript Foundations",
      description:
        "Use JavaScript and TypeScript across both client and server layers.",
      primarySkillSlug: "javascript",
      lessons: [
        {
          id: "fs-js-es6-async",
          legacyIds: ["full-stack-developer-javascript"],
          title: "Modern JavaScript & Async Data Flows",
          description:
            "Master ES6+ syntax, closures, Promises, and async/await for full-stack apps.",
          objectives: [
            "Handle asynchronous API requests and responses",
            "Write clean functional data transformations",
          ],
          duration: "90 mins",
          durationMinutes: 90,
          skillSlug: "javascript",
        },
        {
          id: "fs-ts-core",
          legacyIds: ["full-stack-developer-typescript"],
          title: "TypeScript Interfaces & Shared Data Contracts",
          description:
            "Define clear interfaces for domain models, API payloads, and UI props.",
          objectives: [
            "Model request and response shapes in TypeScript",
            "Prevent runtime undefined/null bugs",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "typescript",
        },
        {
          id: "fs-ts-api-contracts",
          title: "Type-Safe Client–Server Integration",
          description:
            "Validate boundaries between frontend forms and backend JSON endpoints.",
          objectives: [
            "Narrow API error and success states safely",
            "Use generics for reusable fetch wrappers",
          ],
          duration: "60 mins",
          durationMinutes: 60,
          skillSlug: "typescript",
        },
      ],
    },
    {
      id: "fs-stage-3",
      title: "Stage 3: Frontend UI with Tailwind CSS & React.js",
      description:
        "Build themed, component-driven interfaces with React and Tailwind CSS.",
      primarySkillSlug: "react",
      lessons: [
        {
          id: "fs-tailwind-ui",
          legacyIds: ["full-stack-developer-tailwind-css"],
          title: "Component Styling & Dark Mode with Tailwind CSS",
          description:
            "Create responsive cards, modals, and light/dark themes using Tailwind utility tokens.",
          objectives: [
            "Build responsive component layouts quickly",
            "Support consistent light and dark mode contrast",
          ],
          duration: "60 mins",
          durationMinutes: 60,
          skillSlug: "tailwind-css",
        },
        {
          id: "fs-react-components-hooks",
          legacyIds: ["full-stack-developer-react"],
          title: "React Components, State & Effect Hooks",
          description:
            "Manage interactive UI state, forms, and API data fetching with React hooks.",
          objectives: [
            "Build controlled forms with loading and error states",
            "Synchronize component state with backend updates",
          ],
          duration: "90 mins",
          durationMinutes: 90,
          skillSlug: "react",
        },
        {
          id: "fs-react-state-forms",
          title: "Shared Context & Optimistic UI Updates",
          description:
            "Coordinate global auth/profile context and responsive optimistic interactions.",
          objectives: [
            "Share authenticated user state across views",
            "Implement optimistic updates with rollback on error",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "react",
        },
      ],
    },
    {
      id: "fs-stage-4",
      title: "Stage 4: Full-Stack React with Next.js",
      description:
        "Architect multi-route applications using Next.js App Router.",
      primarySkillSlug: "nextjs",
      lessons: [
        {
          id: "fs-nextjs-app-router",
          legacyIds: ["full-stack-developer-nextjs"],
          title: "App Router, Dynamic Pages & Nested Layouts",
          description:
            "Structure marketing, auth, and application routes with shared layouts.",
          objectives: [
            "Organize route segments and dynamic parameters",
            "Separate Server and Client Component boundaries",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "nextjs",
        },
        {
          id: "fs-nextjs-data-fetching",
          title: "Client–API Integration & Protected Routes",
          description:
            "Connect Next.js pages to backend REST APIs with token-authenticated requests.",
          objectives: [
            "Guard authenticated routes cleanly",
            "Handle loading skeletons and network error states",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "nextjs",
        },
        {
          id: "fs-nextjs-auth-routing",
          title: "Production Build & Route Optimization",
          description:
            "Verify static generation, dynamic rendering, and bundle hygiene via Next.js builds.",
          objectives: [
            "Inspect static vs dynamic route output",
            "Resolve build-time lint and type issues",
          ],
          duration: "60 mins",
          durationMinutes: 60,
          skillSlug: "nextjs",
        },
      ],
    },
    {
      id: "fs-stage-5",
      title: "Stage 5: Backend Services with Node.js & Express.js",
      description:
        "Build secure, modular REST APIs in Node.js and Express.js.",
      primarySkillSlug: "nodejs",
      lessons: [
        {
          id: "fs-node-runtime",
          legacyIds: ["full-stack-developer-nodejs"],
          title: "Node.js Server Architecture & Environment Config",
          description:
            "Configure Express servers, environment variables, and non-blocking async services.",
          objectives: [
            "Run and structure a Node.js API service",
            "Manage CORS and JSON body limits",
          ],
          duration: "60 mins",
          durationMinutes: 60,
          skillSlug: "nodejs",
        },
        {
          id: "fs-express-rest-apis",
          legacyIds: ["full-stack-developer-expressjs"],
          title: "RESTful Controllers, Validation & Error Middleware",
          description:
            "Implement CRUD endpoints with strict input sanitization and centralized error handling.",
          objectives: [
            "Validate request bodies and route parameters",
            "Return consistent JSON error shapes",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "expressjs",
        },
        {
          id: "fs-express-security",
          title: "Authentication Middleware & Ownership Checks",
          description:
            "Verify user tokens server-side and enforce ownership on every user-scoped mutation.",
          objectives: [
            "Derive user identity strictly from verified tokens",
            "Prevent cross-user data access",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "expressjs",
        },
      ],
    },
    {
      id: "fs-stage-6",
      title: "Stage 6: Database Architecture with MongoDB & SQL",
      description:
        "Persist, query, and relate application data across MongoDB and SQL databases.",
      primarySkillSlug: "mongodb",
      lessons: [
        {
          id: "fs-mongo-modeling",
          legacyIds: ["full-stack-developer-mongodb"],
          title: "MongoDB Schemas, Indexes & User Progress",
          description:
            "Model users, notes, attempts, and progress documents with Mongoose schemas.",
          objectives: [
            "Design indexed MongoDB collections",
            "Persist user state atomically",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "mongodb",
        },
        {
          id: "fs-sql-joins",
          legacyIds: ["full-stack-developer-sql"],
          title: "SQL Relational Modeling & JOIN Queries",
          description:
            "Model structured relational schemas and write multi-table SQL queries.",
          objectives: [
            "Understand when to choose relational vs document storage",
            "Write JOIN and GROUP BY queries confidently",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "sql",
        },
        {
          id: "fs-db-integration",
          title: "End-to-End Persistence & Data Integrity",
          description:
            "Connect frontend mutations, Express API validation, and database persistence into one reliable flow.",
          objectives: [
            "Verify database state after API writes",
            "Handle cascade cleanup and idempotency",
          ],
          duration: "60 mins",
          durationMinutes: 60,
          skillSlug: "mongodb",
        },
      ],
    },
  ],

  "software-developer": [
    {
      id: "sd-stage-1",
      title: "Stage 1: Procedural Foundations & Memory in C",
      description:
        "Understand how computers execute code, manage stack/heap memory, and use pointers in C.",
      primarySkillSlug: "c",
      lessons: [
        {
          id: "sd-c-syntax-control",
          legacyIds: ["software-developer-c"],
          title: "C Syntax, Types & Control Flow",
          description:
            "Write compiled C programs using variables, loops, conditionals, and functions.",
          objectives: [
            "Compile and debug C programs",
            "Understand primitive types and memory sizes",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "c",
        },
        {
          id: "sd-c-pointers-memory",
          title: "Pointers, Arrays & Dynamic Memory",
          description:
            "Work directly with memory addresses, pointer arithmetic, malloc, and free.",
          objectives: [
            "Trace stack vs heap allocations",
            "Avoid memory leaks and dangling pointers",
          ],
          duration: "90 mins",
          durationMinutes: 90,
          skillSlug: "c",
        },
        {
          id: "sd-c-structs-files",
          title: "Structs & File I/O in C",
          description:
            "Group structured records with structs and read/write files safely.",
          objectives: [
            "Define and pass structs by pointer",
            "Handle file streams cleanly",
          ],
          duration: "60 mins",
          durationMinutes: 60,
          skillSlug: "c",
        },
      ],
    },
    {
      id: "sd-stage-2",
      title: "Stage 2: Modern C++ & Standard Template Library",
      description:
        "Build high-performance programs using C++ references, containers, and algorithms.",
      primarySkillSlug: "cpp",
      lessons: [
        {
          id: "sd-cpp-basics-refs",
          legacyIds: ["software-developer-cpp"],
          title: "C++ References, Const Correctness & RAII",
          description:
            "Transition from C to C++ with references, namespaces, and deterministic resource management.",
          objectives: [
            "Use pass-by-reference to avoid unnecessary copies",
            "Apply RAII principles for safe resource lifetimes",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "cpp",
        },
        {
          id: "sd-cpp-stl",
          title: "STL Containers & Iterators",
          description:
            "Leverage vector, unordered_map, set, stack, queue, and priority_queue.",
          objectives: [
            "Choose the right STL container for each access pattern",
            "Use iterators and range-based loops",
          ],
          duration: "90 mins",
          durationMinutes: 90,
          skillSlug: "cpp",
        },
        {
          id: "sd-cpp-templates",
          title: "Templates & STL Algorithms",
          description:
            "Write generic functions and apply sort, binary_search, and custom comparators.",
          objectives: [
            "Write reusable template utilities",
            "Combine STL algorithms with lambdas",
          ],
          duration: "60 mins",
          durationMinutes: 60,
          skillSlug: "cpp",
        },
      ],
    },
    {
      id: "sd-stage-3",
      title: "Stage 3: Object-Oriented Design & Java",
      description:
        "Architect maintainable, modular software using OOP principles and Java.",
      primarySkillSlug: "object-oriented-programming",
      lessons: [
        {
          id: "sd-oop-principles",
          legacyIds: ["software-developer-object-oriented-programming"],
          title: "Encapsulation, Inheritance, Polymorphism & Abstraction",
          description:
            "Model real-world domains with classes, interfaces, and clean responsibilities.",
          objectives: [
            "Apply the four pillars of OOP effectively",
            "Prefer composition over deep inheritance hierarchies",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "object-oriented-programming",
        },
        {
          id: "sd-java-classes-collections",
          legacyIds: ["software-developer-java"],
          title: "Java Classes, Exceptions & Collections Framework",
          description:
            "Build strongly-typed Java applications using List, Map, Set, and checked/unchecked exceptions.",
          objectives: [
            "Structure packages, classes, and interfaces in Java",
            "Use Java Collections and Streams cleanly",
          ],
          duration: "90 mins",
          durationMinutes: 90,
          skillSlug: "java",
        },
        {
          id: "sd-oop-solid-patterns",
          title: "SOLID Design Principles & Clean Interfaces",
          description:
            "Refactor tightly coupled code into extensible, testable object-oriented modules.",
          objectives: [
            "Apply Single Responsibility and Dependency Inversion",
            "Design cohesive class contracts",
          ],
          duration: "60 mins",
          durationMinutes: 60,
          skillSlug: "object-oriented-programming",
        },
      ],
    },
    {
      id: "sd-stage-4",
      title: "Stage 4: Multi-Paradigm Scripting with Python & JavaScript",
      description:
        "Expand engineering versatility across Python and JavaScript ecosystems.",
      primarySkillSlug: "python",
      lessons: [
        {
          id: "sd-python-core",
          legacyIds: ["software-developer-python"],
          title: "Python Data Structures, Functions & Modules",
          description:
            "Write idiomatic Python with lists, dicts, comprehensions, virtual environments, and modules.",
          objectives: [
            "Build clean Python scripts and CLI utilities",
            "Manage dependencies with virtual environments",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "python",
        },
        {
          id: "sd-js-runtime",
          legacyIds: ["software-developer-javascript"],
          title: "JavaScript Functional Patterns & Async Execution",
          description:
            "Apply higher-order functions, closures, and async workflows in JavaScript.",
          objectives: [
            "Use functional array transformations effectively",
            "Handle async tasks with Promises and async/await",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "javascript",
        },
        {
          id: "sd-scripting-testing",
          title: "Debugging, Edge Cases & Clean Code Practices",
          description:
            "Write readable functions with early returns, boundary checks, and reproducible debugging.",
          objectives: [
            "Identify off-by-one and null-handling edge cases",
            "Refactor duplicated logic into shared helpers",
          ],
          duration: "60 mins",
          durationMinutes: 60,
          skillSlug: "python",
        },
      ],
    },
    {
      id: "sd-stage-5",
      title: "Stage 5: Data Structures, Algorithms & Git Engineering",
      description:
        "Solve algorithmic problems efficiently and collaborate like a professional engineer.",
      primarySkillSlug: "data-structures-algorithms",
      lessons: [
        {
          id: "sd-dsa-complexity-linear",
          legacyIds: ["software-developer-data-structures-algorithms"],
          title: "Big-O Complexity, Arrays, Hashing & Linked Structures",
          description:
            "Analyze time and space complexity and solve sliding-window, two-pointer, and hash-map problems.",
          objectives: [
            "Calculate Big-O time and space bounds",
            "Use hash tables, stacks, and queues optimally",
          ],
          duration: "90 mins",
          durationMinutes: 90,
          skillSlug: "data-structures-algorithms",
        },
        {
          id: "sd-dsa-trees-graphs",
          title: "Recursion, Trees, Graphs & Dynamic Programming",
          description:
            "Implement BFS, DFS, binary search trees, topological sorting, and memoized DP.",
          objectives: [
            "Traverse trees and graphs with BFS and DFS",
            "Break overlapping subproblems down using DP",
          ],
          duration: "120 mins",
          durationMinutes: 120,
          skillSlug: "data-structures-algorithms",
        },
        {
          id: "sd-git-engineering",
          legacyIds: ["software-developer-git"],
          title: "Git Internals, Rebasing & Team Workflows",
          description:
            "Maintain clean commit graphs, cherry-pick fixes, and collaborate through code reviews.",
          objectives: [
            "Keep feature branches clean and reviewable",
            "Recover safely from mistakes using git log and reflog",
          ],
          duration: "60 mins",
          durationMinutes: 60,
          skillSlug: "git",
        },
      ],
    },
  ],

  "ai-engineer": [
    {
      id: "ai-stage-1",
      title: "Stage 1: Python Foundations for AI",
      description:
        "Build fluent Python skills for numerical workflows, data pipelines, and model scripts.",
      primarySkillSlug: "python",
      lessons: [
        {
          id: "ai-python-syntax",
          legacyIds: ["ai-engineer-python"],
          title: "Python Core Syntax, Control Flow & Functions",
          description:
            "Master variables, loops, functions, type hints, and modular Python scripts.",
          objectives: [
            "Write clean, well-typed Python functions",
            "Structure reusable AI utility modules",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "python",
        },
        {
          id: "ai-python-structures",
          title: "Collections, Comprehensions & Generators",
          description:
            "Process datasets efficiently using lists, dictionaries, sets, comprehensions, and iterators.",
          objectives: [
            "Transform nested data structures cleanly",
            "Stream large inputs with Python generators",
          ],
          duration: "60 mins",
          durationMinutes: 60,
          skillSlug: "python",
        },
        {
          id: "ai-python-env",
          title: "Virtual Environments, Packages & Reproducibility",
          description:
            "Isolate AI dependencies with venv, requirements files, and deterministic seeds.",
          objectives: [
            "Manage isolated Python environments",
            "Pin package versions for reproducible experiments",
          ],
          duration: "45 mins",
          durationMinutes: 45,
          skillSlug: "python",
        },
      ],
    },
    {
      id: "ai-stage-2",
      title: "Stage 2: Mathematics for Artificial Intelligence",
      description:
        "Understand the linear algebra, calculus, and probability powering modern AI models.",
      primarySkillSlug: "mathematics-for-ai",
      lessons: [
        {
          id: "ai-math-linear-algebra",
          legacyIds: ["ai-engineer-mathematics-for-ai"],
          title: "Vectors, Matrices & Linear Transformations",
          description:
            "Learn dot products, matrix multiplication, norms, and eigenvalues used in embeddings and layers.",
          objectives: [
            "Compute matrix operations and vector similarities",
            "Interpret shapes and dimensions in neural layers",
          ],
          duration: "90 mins",
          durationMinutes: 90,
          skillSlug: "mathematics-for-ai",
        },
        {
          id: "ai-math-calculus-gradients",
          title: "Derivatives, Partial Gradients & Chain Rule",
          description:
            "Understand how gradient descent and backpropagation minimize loss functions.",
          objectives: [
            "Compute partial derivatives and gradients",
            "Explain learning rates and optimization steps",
          ],
          duration: "90 mins",
          durationMinutes: 90,
          skillSlug: "mathematics-for-ai",
        },
        {
          id: "ai-math-probability",
          title: "Probability, Distributions & Bayes' Theorem",
          description:
            "Apply conditional probability, expectation, variance, and maximum likelihood concepts.",
          objectives: [
            "Interpret probabilistic model outputs and softmax",
            "Reason about uncertainty and sampling",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "mathematics-for-ai",
        },
      ],
    },
    {
      id: "ai-stage-3",
      title: "Stage 3: Core Machine Learning",
      description:
        "Train, validate, and evaluate classical supervised and unsupervised ML models.",
      primarySkillSlug: "machine-learning",
      lessons: [
        {
          id: "ai-ml-supervised",
          legacyIds: ["ai-engineer-machine-learning"],
          title: "Supervised Learning: Regression & Classification",
          description:
            "Understand linear/logistic regression, decision trees, random forests, and gradient boosting.",
          objectives: [
            "Select appropriate models for regression vs classification",
            "Fit and interpret baseline ML models",
          ],
          duration: "90 mins",
          durationMinutes: 90,
          skillSlug: "machine-learning",
        },
        {
          id: "ai-ml-unsupervised",
          title: "Unsupervised Learning: Clustering & Dimensionality Reduction",
          description:
            "Discover structure in unlabeled data with k-means clustering and PCA.",
          objectives: [
            "Segment data with clustering algorithms",
            "Reduce feature dimensionality without losing signal",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "machine-learning",
        },
        {
          id: "ai-ml-evaluation",
          title: "Bias–Variance Tradeoff, Cross-Validation & Metrics",
          description:
            "Prevent overfitting and evaluate models with precision, recall, F1, ROC-AUC, and RMSE.",
          objectives: [
            "Detect underfitting and overfitting using validation splits",
            "Choose evaluation metrics aligned with problem goals",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "machine-learning",
        },
      ],
    },
    {
      id: "ai-stage-4",
      title: "Stage 4: Deep Learning & TensorFlow",
      description:
        "Design, train, and regularize neural networks using TensorFlow and Keras.",
      primarySkillSlug: "deep-learning",
      lessons: [
        {
          id: "ai-dl-neural-nets",
          legacyIds: ["ai-engineer-deep-learning"],
          title: "Neural Networks, Activations & Backpropagation",
          description:
            "Build multi-layer perceptrons with ReLU, Adam optimization, dropout, and batch normalization.",
          objectives: [
            "Explain forward pass, loss computation, and backprop",
            "Prevent overfitting with regularization techniques",
          ],
          duration: "90 mins",
          durationMinutes: 90,
          skillSlug: "deep-learning",
        },
        {
          id: "ai-dl-cnn-rnn",
          title: "Convolutional, Sequence & Transformer Architectures",
          description:
            "Understand CNNs for vision, sequence models, and self-attention transformers.",
          objectives: [
            "Match neural architectures to image, sequence, or text tasks",
            "Explain self-attention at a conceptual level",
          ],
          duration: "90 mins",
          durationMinutes: 90,
          skillSlug: "deep-learning",
        },
        {
          id: "ai-tf-keras-training",
          legacyIds: ["ai-engineer-tensorflow"],
          title: "Building & Training Models with TensorFlow",
          description:
            "Use TensorFlow tensors, tf.data pipelines, Keras Sequential/Functional APIs, and callbacks.",
          objectives: [
            "Train and evaluate Keras models on structured datasets",
            "Save, reload, and run inference with trained models",
          ],
          duration: "90 mins",
          durationMinutes: 90,
          skillSlug: "tensorflow",
        },
      ],
    },
    {
      id: "ai-stage-5",
      title: "Stage 5: Generative AI & LLM Systems",
      description:
        "Build reliable applications powered by large language models, embeddings, and RAG.",
      primarySkillSlug: "generative-ai",
      lessons: [
        {
          id: "ai-genai-llms-prompting",
          legacyIds: ["ai-engineer-generative-ai"],
          title: "Large Language Models, Tokens & Prompt Engineering",
          description:
            "Understand context windows, tokenization, system instructions, and structured JSON outputs.",
          objectives: [
            "Design reliable, testable prompts and structured schemas",
            "Control temperature and token budgets",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "generative-ai",
        },
        {
          id: "ai-genai-rag-eval",
          title: "Embeddings, Retrieval-Augmented Generation & Evaluation",
          description:
            "Ground LLM responses in domain documents using vector similarity and measure output quality.",
          objectives: [
            "Architect a basic chunking, embedding, and retrieval pipeline",
            "Evaluate hallucinations, latency, and grounding accuracy",
          ],
          duration: "90 mins",
          durationMinutes: 90,
          skillSlug: "generative-ai",
        },
      ],
    },
  ],

  "data-scientist": [
    {
      id: "ds-stage-1",
      title: "Stage 1: Python & SQL Data Foundations",
      description:
        "Write clean Python code and extract analytical datasets from relational databases with SQL.",
      primarySkillSlug: "python",
      lessons: [
        {
          id: "ds-python-basics",
          legacyIds: ["data-scientist-python"],
          title: "Python Fundamentals for Data Workflows",
          description:
            "Use Python data structures, functions, and file parsing to prepare raw datasets.",
          objectives: [
            "Read and parse CSV/JSON datasets in Python",
            "Write modular data-processing functions",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "python",
        },
        {
          id: "ds-sql-queries",
          legacyIds: ["data-scientist-sql"],
          title: "SQL Extraction, Filtering & Multi-Table JOINs",
          description:
            "Query warehouse tables using SELECT, WHERE, CTEs, and JOIN operations.",
          objectives: [
            "Extract clean analytical cohorts from relational tables",
            "Combine multiple tables accurately with JOINs",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "sql",
        },
        {
          id: "ds-sql-aggregations",
          title: "SQL Aggregations & Window Functions",
          description:
            "Compute cohort metrics, rankings, and rolling averages using GROUP BY and OVER().",
          objectives: [
            "Aggregate metrics by segments and time periods",
            "Use ROW_NUMBER, RANK, and running totals",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "sql",
        },
      ],
    },
    {
      id: "ds-stage-2",
      title: "Stage 2: Numerical & Tabular Computing",
      description:
        "Manipulate arrays and clean, reshape, and summarize datasets with NumPy and Pandas.",
      primarySkillSlug: "pandas",
      lessons: [
        {
          id: "ds-numpy-arrays",
          legacyIds: ["data-scientist-numpy"],
          title: "NumPy Arrays, Vectorization & Broadcasting",
          description:
            "Perform fast numerical computations on multi-dimensional arrays without Python loops.",
          objectives: [
            "Slice, reshape, and broadcast NumPy arrays",
            "Compute vectorized summary statistics",
          ],
          duration: "60 mins",
          durationMinutes: 60,
          skillSlug: "numpy",
        },
        {
          id: "ds-pandas-dataframes",
          legacyIds: ["data-scientist-pandas"],
          title: "Pandas DataFrames, Indexing & Merging",
          description:
            "Load, filter, sort, join, and group tabular datasets using Pandas.",
          objectives: [
            "Select rows and columns cleanly with loc/iloc",
            "Aggregate and pivot tables with groupby()",
          ],
          duration: "90 mins",
          durationMinutes: 90,
          skillSlug: "pandas",
        },
        {
          id: "ds-pandas-cleaning",
          title: "Data Cleaning, Missing Values & Feature Prep",
          description:
            "Handle nulls, duplicates, outliers, datetime parsing, and categorical encoding.",
          objectives: [
            "Audit dataset quality and missingness patterns",
            "Prepare clean feature tables for analysis and modeling",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "pandas",
        },
      ],
    },
    {
      id: "ds-stage-3",
      title: "Stage 3: Exploratory Data Visualization",
      description:
        "Uncover trends, distributions, and anomalies visually using Matplotlib.",
      primarySkillSlug: "matplotlib",
      lessons: [
        {
          id: "ds-matplotlib-charts",
          legacyIds: ["data-scientist-matplotlib"],
          title: "Line, Bar, Scatter & Distribution Plots",
          description:
            "Build foundational exploratory charts to inspect relationships and distributions.",
          objectives: [
            "Select the right chart type for each variable type",
            "Inspect distributions using histograms and box plots",
          ],
          duration: "60 mins",
          durationMinutes: 60,
          skillSlug: "matplotlib",
        },
        {
          id: "ds-matplotlib-storytelling",
          title: "Subplots, Annotations & Clear Visual Storytelling",
          description:
            "Customize figures, axes, legends, and multi-panel dashboards for stakeholder clarity.",
          objectives: [
            "Design uncluttered multi-panel Matplotlib figures",
            "Label axes, units, and key takeaways clearly",
          ],
          duration: "60 mins",
          durationMinutes: 60,
          skillSlug: "matplotlib",
        },
      ],
    },
    {
      id: "ds-stage-4",
      title: "Stage 4: Statistical Inference & Experimentation",
      description:
        "Quantify uncertainty, test hypotheses, and design valid A/B experiments.",
      primarySkillSlug: "statistics",
      lessons: [
        {
          id: "ds-stats-descriptive",
          legacyIds: ["data-scientist-statistics"],
          title: "Descriptive Statistics, Variance & Correlation",
          description:
            "Summarize center, spread, quantiles, and correlation without falling for Simpson's paradox.",
          objectives: [
            "Interpret mean vs median and standard deviation vs IQR",
            "Distinguish correlation from causation",
          ],
          duration: "60 mins",
          durationMinutes: 60,
          skillSlug: "statistics",
        },
        {
          id: "ds-stats-distributions",
          title: "Probability Distributions, Sampling & Confidence Intervals",
          description:
            "Understand normal/binomial distributions, the Central Limit Theorem, and confidence bounds.",
          objectives: [
            "Estimate population parameters with confidence intervals",
            "Assess sampling bias and sample size needs",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "statistics",
        },
        {
          id: "ds-stats-hypothesis",
          title: "Hypothesis Testing, p-Values & A/B Testing",
          description:
            "Run t-tests, chi-square tests, and statistical power checks for product experiments.",
          objectives: [
            "Formulate null and alternative hypotheses",
            "Interpret p-values, Type I/II errors, and practical significance",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "statistics",
        },
      ],
    },
    {
      id: "ds-stage-5",
      title: "Stage 5: Applied Machine Learning for Data Science",
      description:
        "Build, validate, and interpret predictive models for business and analytical problems.",
      primarySkillSlug: "machine-learning",
      lessons: [
        {
          id: "ds-ml-regression",
          legacyIds: ["data-scientist-machine-learning"],
          title: "Predictive Regression & Feature Engineering",
          description:
            "Predict continuous outcomes with linear/regularized regression and domain-driven features.",
          objectives: [
            "Engineer informative features without data leakage",
            "Evaluate regression models with MAE, RMSE, and R²",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "machine-learning",
        },
        {
          id: "ds-ml-classification",
          title: "Classification Models & Imbalanced Datasets",
          description:
            "Train logistic regression and tree-based classifiers while handling class imbalance.",
          objectives: [
            "Interpret confusion matrices, precision, recall, and ROC-AUC",
            "Handle imbalanced target classes appropriately",
          ],
          duration: "75 mins",
          durationMinutes: 75,
          skillSlug: "machine-learning",
        },
        {
          id: "ds-ml-validation",
          title: "Cross-Validation, Interpretability & Model Reporting",
          description:
            "Validate generalization reliably and communicate feature importance and model limits.",
          objectives: [
            "Prevent train/test leakage with pipelines and cross-validation",
            "Explain model predictions and uncertainty to stakeholders",
          ],
          duration: "60 mins",
          durationMinutes: 60,
          skillSlug: "machine-learning",
        },
      ],
    },
  ],
};

export function getCurriculumForRoadmap(roadmapSlug) {
  return ROADMAP_CURRICULA[roadmapSlug] || [];
}

export function getRoadmapMetrics(roadmapSlug) {
  const stages = getCurriculumForRoadmap(roadmapSlug);
  const lessons = stages.flatMap((stage) => stage.lessons || []);
  const totalMinutes = lessons.reduce(
    (sum, lesson) => sum + (Number(lesson.durationMinutes) || 0),
    0
  );
  const uniqueSkillSlugs = Array.from(
    new Set(lessons.map((lesson) => lesson.skillSlug).filter(Boolean))
  );

  const totalHours = Math.round((totalMinutes / 60) * 10) / 10;

  return {
    modulesCount: stages.length,
    lessonsCount: lessons.length,
    totalMinutes,
    totalHours,
    durationLabel:
      totalHours > 0 ? `${totalHours} Hours` : "Self-paced",
    skillSlugs: uniqueSkillSlugs,
  };
}
