export const webFrontendStudyNotes = [
  // ── HTML (3) ──────────────────────────────────────────────────────────────
  {
    id: "html-semantic-structure",
    skillSlug: "html",
    title: "Semantic HTML5 & Document Outlines",
    explanation:
      "Semantic HTML uses elements that describe their meaning and role in the document—such as <header>, <nav>, <main>, <article>, <section>, and <footer>—rather than generic <div> containers. Browsers, screen readers, and search engines rely on these landmarks to navigate and interpret page hierarchy.",
    keyConcepts: [
      "Document root (<html lang='en'>), <head> metadata, and <body> content",
      "Landmark roles: <header>, <nav>, <main> (one visible per page), and <footer>",
      "Self-contained content (<article>) vs thematic grouping (<section>)",
      "Ordered heading hierarchy (<h1> through <h6>) without skipping levels",
    ],
    syntaxOrFormulas: {
      label: "Semantic Page Skeleton",
      language: "html",
      code: `<header>
  <nav aria-label="Main navigation">...</nav>
</header>
<main>
  <article>
    <h1>Article Title</h1>
    <section><h2>Overview</h2></section>
  </article>
</main>
<footer>...</footer>`,
    },
    example: {
      title: "Accessible Blog Post Layout",
      language: "html",
      code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Semantic HTML Guide</title>
  </head>
  <body>
    <header>
      <nav aria-label="Primary">
        <a href="/learn">Learn</a>
      </nav>
    </header>
    <main>
      <article>
        <h1>Why Landmarks Matter</h1>
        <p>Screen readers can jump directly to main content.</p>
      </article>
    </main>
  </body>
</html>`,
      explanation:
        "Using <main> and <nav aria-label='Primary'> lets assistive technologies jump straight to the article or navigation without tabbing through boilerplate.",
    },
    commonMistakes: [
      "Using multiple visible <main> elements on the same page.",
      "Choosing heading tags (h1–h6) for font size instead of document hierarchy.",
      "Wrapping clickable actions in <div> instead of <button> or <a>.",
    ],
    keyTakeaways: [
      "Prefer semantic landmarks over nested generic <div> wrappers.",
      "Keep one logical <h1> per view and nest subheadings sequentially.",
    ],
  },
  {
    id: "html-forms-validation",
    skillSlug: "html",
    title: "Accessible Forms & Native Input Validation",
    explanation:
      "HTML forms collect structured user input and send or process it reliably. Pairing every control with an explicit <label> and using semantic input types (email, url, number, password) improves mobile keyboards, screen-reader announcements, and built-in constraint validation.",
    keyConcepts: [
      "Explicit label association via for/id attributes",
      "Semantic input types: email, password, number, date, search",
      "Built-in constraints: required, minlength, maxlength, min, max, pattern",
      "Grouping related controls with <fieldset> and <legend>",
    ],
    syntaxOrFormulas: {
      label: "Labeled Form Control",
      language: "html",
      code: `<form action="/subscribe" method="post">
  <label for="user-email">Email Address</label>
  <input id="user-email" name="email" type="email" required />
  <button type="submit">Subscribe</button>
</form>`,
    },
    example: {
      title: "Validated Signup Fieldset",
      language: "html",
      code: `<form>
  <fieldset>
    <legend>Account Credentials</legend>
    <label for="email">Work Email</label>
    <input id="email" type="email" autocomplete="email" required />

    <label for="pwd">Password</label>
    <input id="pwd" type="password" minlength="8" required />
  </fieldset>
  <button type="submit">Create Account</button>
</form>`,
      explanation:
        "type='email' and minlength='8' enforce client-side format and length checks before submission while autocomplete helps password managers.",
    },
    commonMistakes: [
      "Using placeholder text as a replacement for a visible <label>.",
      "Omitting type='button' on non-submit buttons inside a <form> (which default to submit).",
    ],
    keyTakeaways: [
      "Every form input needs a programmatic <label>.",
      "Native HTML validation complements—never replaces—server-side validation.",
    ],
  },
  {
    id: "html-media-accessibility",
    skillSlug: "html",
    title: "Images, Links & Web Accessibility Basics",
    explanation:
      "Accessible markup ensures content works for keyboard-only users, screen readers, and slow networks. Descriptive link text, meaningful alt attributes on images, and proper button vs link semantics form the foundation of inclusive web interfaces.",
    keyConcepts: [
      "Informative alt text vs decorative alt='' on <img> elements",
      "Anchor links (<a href>) for navigation vs <button> for actions",
      "Descriptive link text instead of 'click here'",
      "ARIA attributes (aria-label, aria-expanded, aria-pressed) when native semantics need context",
    ],
    syntaxOrFormulas: {
      label: "Accessible Image & Action",
      language: "html",
      code: `<img src="/diagram.png" alt="Request flow from client to Express API" />
<button type="button" aria-expanded="false">Show Details</button>`,
    },
    example: {
      title: "Card Link vs Icon Button",
      language: "html",
      code: `<article>
  <img src="/logo.svg" alt="" width="40" height="40" />
  <h2>React Hooks</h2>
  <a href="/learn/skills/react">Open React study guide</a>
  <button type="button" aria-label="Bookmark React" aria-pressed="false">
    Save
  </button>
</article>`,
      explanation:
        "The decorative icon uses alt='' so screen readers skip it, the link describes its destination, and aria-pressed communicates toggle state.",
    },
    commonMistakes: [
      "Omitting the alt attribute completely on <img> (causing screen readers to read the raw filename).",
      "Using <a> without href or with href='#' for in-page actions instead of <button>.",
    ],
    keyTakeaways: [
      "Links navigate to URLs; buttons trigger actions or toggle state.",
      "Always provide alt='' for decorative images and concise descriptions for informative ones.",
    ],
  },

  // ── CSS (3) ───────────────────────────────────────────────────────────────
  {
    id: "css-box-model-cascade",
    skillSlug: "css",
    title: "The CSS Box Model, Specificity & Cascade",
    explanation:
      "Every element in CSS is rendered as a rectangular box consisting of content, padding, border, and margin. Understanding box-sizing alongside cascade specificity determines both element dimensions and which style rule wins when selectors overlap.",
    keyConcepts: [
      "Box layers from inside out: content -> padding -> border -> margin",
      "box-sizing: border-box includes padding and border inside width/height",
      "Specificity hierarchy: inline styles > ID (#id) > class/attribute (.cls) > element (div)",
      "Source order breaks ties between selectors of equal specificity",
    ],
    syntaxOrFormulas: {
      label: "Global Border-Box Reset",
      language: "css",
      code: `*, *::before, *::after {
  box-sizing: border-box;
}

.card {
  width: 320px;
  padding: 16px;
  border: 1px solid #e5e5e5;
}`,
    },
    example: {
      title: "Preventing Layout Overflow with border-box",
      language: "css",
      code: `.panel {
  box-sizing: border-box;
  width: 100%;
  padding: 1.5rem;
  border: 2px solid #d4d4d4;
}
/* Total rendered width stays 100%, never 100% + 3rem + 4px */`,
      explanation:
        "With border-box, padding and borders shrink the inner content box rather than expanding the outer box past 100%.",
    },
    commonMistakes: [
      "Using !important to override specificity issues instead of simplifying selectors.",
      "Forgetting vertical margin collapse between adjacent block elements.",
    ],
    keyTakeaways: [
      "Enable box-sizing: border-box globally to keep sizing predictable.",
      "Keep selector specificity low by styling primarily with classes.",
    ],
  },
  {
    id: "css-flexbox-grid",
    skillSlug: "css",
    title: "Modern Layouts with Flexbox & CSS Grid",
    explanation:
      "Flexbox and CSS Grid solve complementary layout problems: Flexbox arranges items along a single primary axis (row or column), while CSS Grid defines two-dimensional rows and columns simultaneously.",
    keyConcepts: [
      "Flexbox main axis (justify-content) vs cross axis (align-items)",
      "flex-wrap: wrap and gap for fluid multi-item rows",
      "CSS Grid grid-template-columns with fr units and repeat(auto-fit, minmax(...))",
      "gap works uniformly in both Flexbox and Grid without margin hacks",
    ],
    syntaxOrFormulas: {
      label: "Flex Centering & Responsive Grid",
      language: "css",
      code: `.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.25rem;
}`,
    },
    example: {
      title: "Responsive Card Grid Without Media Queries",
      language: "css",
      code: `.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
}`,
      explanation:
        "auto-fit with minmax(260px, 1fr) automatically wraps cards into as many equal columns as fit the container width.",
    },
    commonMistakes: [
      "Using Flexbox with fixed percentage widths when CSS Grid handles two-dimensional alignment more cleanly.",
      "Forgetting min-width: 0 on flex/grid children containing truncated text.",
    ],
    keyTakeaways: [
      "Use Flexbox for 1D toolbars, navbars, and alignment; use Grid for 2D page and card layouts.",
      "Prefer gap over outer item margins.",
    ],
  },
  {
    id: "css-responsive-variables",
    skillSlug: "css",
    title: "Responsive Design & CSS Custom Properties",
    explanation:
      "Responsive CSS adapts typography, spacing, and layouts across viewports using relative units (rem, %, vw) and mobile-first media queries. CSS custom properties (--var) centralize theme tokens for light and dark modes.",
    keyConcepts: [
      "Mobile-first @media (min-width: ...) breakpoints",
      "Relative units: rem (root font-size), em (local font-size), %",
      "CSS custom properties declared on :root and overridden on .dark",
      "Smooth state feedback with transition on color, transform, and opacity",
    ],
    syntaxOrFormulas: {
      label: "Theme Tokens & Mobile-First Breakpoint",
      language: "css",
      code: `:root {
  --surface: #ffffff;
  --text-primary: #171717;
}
.dark {
  --surface: #0a0a0a;
  --text-primary: #f5f5f5;
}
.container { padding: 1rem; }
@media (min-width: 768px) {
  .container { padding: 2rem; }
}`,
    },
    example: {
      title: "Theme-Aware Card Surface",
      language: "css",
      code: `.surface-card {
  background-color: var(--surface);
  color: var(--text-primary);
  transition: background-color 150ms ease, color 150ms ease;
}`,
      explanation:
        "Switching the .dark class on <html> updates all components referencing --surface and --text-primary simultaneously.",
    },
    commonMistakes: [
      "Hardcoding px widths on containers, causing horizontal overflow on 360px mobile screens.",
      "Using max-width media queries inconsistently alongside min-width rules.",
    ],
    keyTakeaways: [
      "Design mobile-first and layer enhancements at min-width breakpoints.",
      "Centralize colors in CSS custom properties for maintainable theming.",
    ],
  },

  // ── JavaScript (3) ────────────────────────────────────────────────────────
  {
    id: "js-scope-closures",
    skillSlug: "javascript",
    title: "Block Scope, Lexical Closures & Immutability",
    explanation:
      "Modern JavaScript uses let and const for block-scoped bindings instead of function-scoped var. A closure is created when an inner function retains access to variables from its outer lexical scope even after the outer function has finished executing.",
    keyConcepts: [
      "const prevents binding reassignment; let allows block-scoped reassignment",
      "Lexical scoping: inner functions see outer variables based on source structure",
      "Closures enable private state, factories, and memoization",
      "Spread ({ ...obj }, [...arr]) creates shallow immutable copies",
    ],
    syntaxOrFormulas: {
      label: "Closure Factory Pattern",
      language: "javascript",
      code: `function createCounter(initial = 0) {
  let count = initial;
  return () => ++count;
}
const next = createCounter(10); // 11, 12, ...`,
    },
    example: {
      title: "Immutable State Update with Closures",
      language: "javascript",
      code: `function makeFilter(minScore) {
  return (attempts) => attempts.filter((item) => item.score >= minScore);
}

const passingOnly = makeFilter(70);
const results = passingOnly([{ id: 1, score: 65 }, { id: 2, score: 85 }]);
// [{ id: 2, score: 85 }]`,
      explanation:
        "The returned predicate closes over minScore and uses .filter() to return a new array without mutating the input.",
    },
    commonMistakes: [
      "Mutating arrays or objects in place with .push() or .sort() when UI frameworks expect new references.",
      "Assuming const makes object properties immutable (Object properties can still change unless frozen).",
    ],
    keyTakeaways: [
      "Default to const, use let only when reassigning, and avoid var.",
      "Closures pair functions with their surrounding lexical environment.",
    ],
  },
  {
    id: "js-arrays-objects-es6",
    skillSlug: "javascript",
    title: "ES6+ Destructuring & Functional Array Methods",
    explanation:
      "Declarative array methods—map, filter, find, some, every, and reduce—express data transformations clearly without manual index loops. Destructuring and optional chaining (?.) safely extract nested fields.",
    keyConcepts: [
      "map() transforms each item into a new array of equal length",
      "filter() keeps items matching a boolean predicate",
      "find() returns the first matching item or undefined",
      "Object/array destructuring, default values, and optional chaining (?.)",
    ],
    syntaxOrFormulas: {
      label: "Pipeline Transformation",
      language: "javascript",
      code: `const names = users
  .filter((u) => u.active)
  .map(({ name = "Guest" }) => name.trim());`,
    },
    example: {
      title: "Computing Total Duration Safely",
      language: "javascript",
      code: `const lessons = [
  { title: "HTML", minutes: 45, done: true },
  { title: "CSS", minutes: 60, done: false },
];

const completedMinutes = lessons
  .filter((l) => l.done)
  .reduce((sum, l) => sum + (l?.minutes ?? 0), 0); // 45`,
      explanation:
        "Chaining filter and reduce separates selection from aggregation while nullish coalescing (??) guards against missing numbers.",
    },
    commonMistakes: [
      "Using .forEach() when .map() is needed, resulting in undefined.",
      "Using || instead of ?? when 0 or '' is a valid value.",
    ],
    keyTakeaways: [
      "Prefer map/filter/reduce for readable, side-effect-free transforms.",
      "Use ?. and ?? to handle missing properties without masking 0 or false.",
    ],
  },
  {
    id: "js-async-promises-fetch",
    skillSlug: "javascript",
    title: "Event Loop, Promises & Async/Await",
    explanation:
      "JavaScript runs on a single-threaded call stack and coordinates asynchronous work—timers, network requests, and microtasks—through the event loop. async/await provides clean sequential syntax over Promises.",
    keyConcepts: [
      "Promise states: pending, fulfilled, rejected",
      "Microtask queue (Promise callbacks) runs before macrotasks (setTimeout)",
      "async functions always return a Promise; await pauses until settlement",
      "Promise.all() runs independent async tasks concurrently",
    ],
    syntaxOrFormulas: {
      label: "Async Fetch with Error Handling",
      language: "javascript",
      code: `async function loadProfile(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  return res.json();
}`,
    },
    example: {
      title: "Parallel Requests with try/catch",
      language: "javascript",
      code: `async function loadDashboard() {
  try {
    const [roadmaps, notes] = await Promise.all([
      fetch("/api/roadmaps/my").then((r) => r.json()),
      fetch("/api/notes").then((r) => r.json()),
    ]);
    return { roadmaps, notes };
  } catch (err) {
    console.error("Load failed:", err.message);
    return null;
  }
}`,
      explanation:
        "Promise.all fires both requests simultaneously instead of waiting sequentially, cutting total latency.",
    },
    commonMistakes: [
      "Forgetting that fetch() only rejects on network failures, not HTTP 404/500 responses (always check res.ok).",
      "Awaiting independent requests sequentially in a loop when Promise.all can run them concurrently.",
    ],
    keyTakeaways: [
      "Always check res.ok and wrap await calls in try/catch.",
      "Use Promise.all for independent concurrent I/O.",
    ],
  },

  // ── TypeScript (3) ────────────────────────────────────────────────────────
  {
    id: "ts-types-interfaces",
    skillSlug: "typescript",
    title: "Static Types, Interfaces & Type Aliases",
    explanation:
      "TypeScript adds a static type checker over JavaScript so type mismatches, missing properties, and typos are caught before runtime. Interfaces and type aliases describe the exact shape of objects, props, and API payloads.",
    keyConcepts: [
      "Primitive types: string, number, boolean, null, undefined",
      "Typed arrays (string[]) and tuple types ([string, number])",
      "interface vs type alias for object contracts and union types",
      "Optional properties (?) and readonly modifiers",
    ],
    syntaxOrFormulas: {
      label: "Interface & Union Type",
      language: "typescript",
      code: `type Difficulty = "Beginner" | "Intermediate" | "Advanced";

interface SkillCardProps {
  slug: string;
  name: string;
  level: Difficulty;
  lessons?: number;
}`,
    },
    example: {
      title: "Typed Function Contract",
      language: "typescript",
      code: `interface Lesson {
  id: string;
  minutes: number;
}

function totalMinutes(lessons: Lesson[]): number {
  return lessons.reduce((sum, item) => sum + item.minutes, 0);
}`,
      explanation:
        "If a caller passes an object missing minutes or with a string value, the TypeScript compiler flags it immediately.",
    },
    commonMistakes: [
      "Overusing any, which disables TypeScript checking across callers.",
      "Duplicating object shapes instead of exporting a shared interface.",
    ],
    keyTakeaways: [
      "Use literal unions ('Beginner' | 'Intermediate') to constrain valid values.",
      "Avoid any; prefer unknown when an input type is not yet verified.",
    ],
  },
  {
    id: "ts-narrowing-unions",
    skillSlug: "typescript",
    title: "Discriminated Unions & Type Narrowing",
    explanation:
      "Type narrowing refines a broad union type into a specific type inside conditional branches using typeof, in, Array.isArray, or discriminant tag properties.",
    keyConcepts: [
      "Union types (A | B) represent values that can be one of several types",
      "typeof guards for primitives and in operator for object properties",
      "Discriminated unions using a shared literal field (e.g. status: 'ok' | 'error')",
      "Exhaustive checks with never",
    ],
    syntaxOrFormulas: {
      label: "Discriminated Union",
      language: "typescript",
      code: `type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; message: string };

function unwrap<T>(res: ApiResult<T>): T {
  if (!res.ok) throw new Error(res.message);
  return res.data;
}`,
    },
    example: {
      title: "Narrowing Unknown Errors",
      language: "typescript",
      code: `function getErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message;
  if (typeof err === "string") return err;
  return "Unexpected error";
}`,
      explanation:
        "Because catch (err) is unknown in strict mode, instanceof and typeof narrow err safely before accessing .message.",
    },
    commonMistakes: [
      "Using type assertions (value as User) instead of runtime narrowing guards.",
      "Forgetting to handle null or undefined when strictNullChecks is enabled.",
    ],
    keyTakeaways: [
      "Discriminated unions make state transitions impossible to misread.",
      "Prefer narrowing over unsafe type casts.",
    ],
  },
  {
    id: "ts-generics-utilities",
    skillSlug: "typescript",
    title: "Generics & Built-in Utility Types",
    explanation:
      "Generics parameterize types just like function arguments parameterize values, allowing reusable helpers and data structures without losing type inference. Built-in utility types derive new types from existing ones.",
    keyConcepts: [
      "Generic functions <T>(items: T[]) and generic interfaces",
      "Type constraints using <T extends { id: string }>",
      "Partial<T>, Pick<T, K>, Omit<T, K>, and Record<K, V>",
      "Type inference automatically deduces T from call arguments",
    ],
    syntaxOrFormulas: {
      label: "Generic Lookup & Utility Types",
      language: "typescript",
      code: `function findById<T extends { id: string }>(items: T[], id: string): T | undefined {
  return items.find((item) => item.id === id);
}

type ProfilePatch = Partial<Pick<UserProfile, "name" | "bio">>;`,
    },
    example: {
      title: "Typed Dictionary with Record",
      language: "typescript",
      code: `type DomainKey = "web" | "ai" | "data";
const counts: Record<DomainKey, number> = {
  web: 12,
  ai: 6,
  data: 7,
};`,
      explanation:
        "Record<DomainKey, number> guarantees every domain key is present and maps to a numeric count.",
    },
    commonMistakes: [
      "Adding unnecessary generic type parameters that are only used once.",
      "Re-writing partial update interfaces manually instead of using Partial<T>.",
    ],
    keyTakeaways: [
      "Generics preserve exact types across reusable wrappers and collections.",
      "Use Pick, Omit, Partial, and Record to keep derived types in sync.",
    ],
  },

  // ── React.js (3) ──────────────────────────────────────────────────────────
  {
    id: "react-components-props",
    skillSlug: "react",
    title: "Components, JSX & Unidirectional Props",
    explanation:
      "React interfaces are composed from small, reusable functions called components that return JSX. Data flows top-down from parent to child via immutable props, making UI rendering predictable.",
    keyConcepts: [
      "Functional components return JSX describing UI for the current state",
      "Props are read-only inputs passed from parent to child",
      "children prop enables flexible layout wrappers and cards",
      "Stable unique key props are required when rendering arrays with .map()",
    ],
    syntaxOrFormulas: {
      label: "Component with Props & List Keys",
      language: "jsx",
      code: `function SkillBadge({ name, level }) {
  return (
    <li>
      <strong>{name}</strong> — <span>{level}</span>
    </li>
  );
}`,
    },
    example: {
      title: "Rendering a Filtered Skill List",
      language: "jsx",
      code: `export default function SkillList({ items }) {
  if (items.length === 0) return <p>No matching skills.</p>;
  return (
    <ul>
      {items.map((skill) => (
        <SkillBadge key={skill.slug} name={skill.name} level={skill.level} />
      ))}
    </ul>
  );
}`,
      explanation:
        "Using skill.slug as the key helps React match DOM nodes accurately when the list is filtered or reordered.",
    },
    commonMistakes: [
      "Using array index as key on lists that are filtered, sorted, or edited.",
      "Mutating props inside a child component.",
    ],
    keyTakeaways: [
      "Keep components pure: same props and state should produce the same JSX.",
      "Always use stable IDs or slugs for list keys.",
    ],
  },
  {
    id: "react-hooks-state-effects",
    skillSlug: "react",
    title: "useState, useEffect & Rules of Hooks",
    explanation:
      "useState stores local component state across renders, while useEffect synchronizes a component with external systems such as network APIs, subscriptions, or browser listeners.",
    keyConcepts: [
      "Always replace state immutably (never mutate arrays/objects in place)",
      "Functional updates setCount((prev) => prev + 1) prevent stale state",
      "useEffect dependency array controls when effects re-run",
      "Cleanup functions prevent memory leaks and race conditions on unmount",
    ],
    syntaxOrFormulas: {
      label: "Async Effect with Cancellation Guard",
      language: "jsx",
      code: `useEffect(() => {
  let active = true;
  fetchData(slug).then((data) => {
    if (active) setData(data);
  });
  return () => {
    active = false;
  };
}, [slug]);`,
    },
    example: {
      title: "Controlled Input with Toggle State",
      language: "jsx",
      code: `const [query, setQuery] = useState("");
const [open, setOpen] = useState(false);

return (
  <div>
    <input value={query} onChange={(e) => setQuery(e.target.value)} />
    <button type="button" onClick={() => setOpen((prev) => !prev)}>
      {open ? "Hide" : "Show"}
    </button>
  </div>
);`,
      explanation:
        "Functional toggling (prev => !prev) guarantees rapid clicks always flip the latest boolean state.",
    },
    commonMistakes: [
      "Calling hooks inside if statements, loops, or nested callbacks.",
      "Omitting dependencies from useEffect or calling setState synchronously on every render.",
    ],
    keyTakeaways: [
      "Only call hooks at the top level of React components or custom hooks.",
      "Use useEffect only for external synchronization, not derived values (use useMemo or plain variables instead).",
    ],
  },
  {
    id: "react-context-shared-state",
    skillSlug: "react",
    title: "Context API & Shared Application State",
    explanation:
      "React Context lets a parent Provider share values—such as theme preference, authenticated user, or profile data—with deeply nested consumers without passing props through every intermediate level.",
    keyConcepts: [
      "createContext(null) paired with a custom Provider component",
      "Custom consumer hook (e.g. useAuth) that throws if used outside Provider",
      "Memoize context values with useMemo to avoid unnecessary consumer re-renders",
      "Avoid putting rapidly changing form inputs into top-level Context",
    ],
    syntaxOrFormulas: {
      label: "Context Provider & Hook Pattern",
      language: "jsx",
      code: `const ThemeContext = createContext(null);

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be inside ThemeProvider");
  return ctx;
}`,
    },
    example: {
      title: "Shared Profile Sync Pattern",
      language: "jsx",
      code: `function UserProfileProvider({ children }) {
  const [profile, setProfile] = useState(null);
  const value = useMemo(() => ({ profile, setProfile }), [profile]);
  return (
    <ProfileContext.Provider value={value}>
      {children}
    </ProfileContext.Provider>
  );
}`,
      explanation:
        "Mounting UserProfileProvider at the app root ensures Navbar, Dashboard, and Settings all read the same live profile object.",
    },
    commonMistakes: [
      "Calling hooks from separate instances expecting local useState to synchronize across sibling components.",
      "Creating a new inline object literal in value={{ ... }} on every render without useMemo.",
    ],
    keyTakeaways: [
      "Use Context when multiple distant parts of the UI must stay synchronized.",
      "Wrap context access in a custom hook for clear error boundaries.",
    ],
  },

  // ── Next.js (3) ───────────────────────────────────────────────────────────
  {
    id: "nextjs-app-router-routing",
    skillSlug: "nextjs",
    title: "App Router, File Conventions & Dynamic Segments",
    explanation:
      "Next.js App Router maps folders inside src/app directly to URL routes. Special files—page.js, layout.js, loading.js, and not-found.js—compose nested UI shells, while bracket folders like [skill] handle dynamic route parameters.",
    keyConcepts: [
      "Folder path defines the URL; page.js makes a segment publicly routable",
      "layout.js wraps child routes and preserves state across client navigation",
      "Dynamic segments ([skill], [roadmap]) receive params as a Promise in Next.js 15/16",
      "Use next/link (<Link href=...>) for client-side prefetching and transitions",
    ],
    syntaxOrFormulas: {
      label: "Dynamic Route Component",
      language: "jsx",
      code: `import { use } from "react";

export default function SkillPage({ params }) {
  const { skill: slug } = use(params);
  return <h1>Skill: {slug}</h1>;
}`,
    },
    example: {
      title: "Shared Learn Section Layout",
      language: "jsx",
      code: `export default function LearnLayout({ children }) {
  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-64 lg:block">Sidebar</aside>
      <main className="flex-1">{children}</main>
    </div>
  );
}`,
      explanation:
        "Placing LearnLayout in src/app/learn/layout.js keeps the sidebar mounted while navigating between Domains, Skills, and Roadmaps.",
    },
    commonMistakes: [
      "Using standard <a> tags for internal routes instead of next/link, causing full page reloads.",
      "Accessing params.slug synchronously without React's use(params) or async/await.",
    ],
    keyTakeaways: [
      "Keep shared shells in layout.js so navigation stays instant.",
      "Unwrap dynamic route params with use(params) in Client Components or await params in Server Components.",
    ],
  },
  {
    id: "nextjs-server-client-components",
    skillSlug: "nextjs",
    title: "Server vs Client Components & Hydration",
    explanation:
      "By default, App Router components are React Server Components that run on the server and ship zero client JavaScript. Adding 'use client' opts a file and its imports into browser interactivity (hooks, event handlers, localStorage).",
    keyConcepts: [
      "Server Components: zero client JS, direct metadata exports, cannot use useState/onClick",
      "Client Components ('use client'): support hooks, browser APIs, and event listeners",
      "Push 'use client' leaves as deep in the component tree as possible",
      "Hydration mismatches occur when server HTML differs from initial client render",
    ],
    syntaxOrFormulas: {
      label: "Thin Client Provider Boundary",
      language: "jsx",
      code: `// src/app/layout.js (Server Component)
export const metadata = { title: "BuildStack" };

export default function RootLayout({ children }) {
  return (
    <html>
      <body><Providers>{children}</Providers></body>
    </html>
  );
}`,
    },
    example: {
      title: "Avoiding Hydration Mismatches on Dates/Themes",
      language: "jsx",
      code: `"use client";
// Read theme on <html> before hydration via an inline script,
// and avoid rendering random/client-only values differently on first pass.`,
      explanation:
        "Ensuring the first client render matches server-rendered HTML prevents React hydration warnings and visual flashing.",
    },
    commonMistakes: [
      "Marking root layout.js with 'use client', which disables Server Component metadata exports.",
      "Reading window or localStorage directly during initial render without guarding or matching SSR.",
    ],
    keyTakeaways: [
      "Keep layouts and static pages as Server Components; isolate interactivity into Client leaves.",
      "Match initial client output to SSR HTML to prevent hydration errors.",
    ],
  },
  {
    id: "nextjs-data-builds",
    skillSlug: "nextjs",
    title: "Production Builds, Route Modes & Optimization",
    explanation:
      "Running next build compiles TypeScript/JSX, optimizes CSS and JavaScript bundles, and classifies routes as static (prerendered) or dynamic (server-rendered on demand).",
    keyConcepts: [
      "Static routes (○) are prerendered at build time for instant delivery",
      "Dynamic routes (ƒ) render on demand for params or searchParams",
      "Wrap useSearchParams() consumers in <Suspense> to avoid build errors",
      "Use next/image or explicit dimensions to prevent layout shift (CLS)",
    ],
    syntaxOrFormulas: {
      label: "Suspense Boundary for useSearchParams",
      language: "jsx",
      code: `import { Suspense } from "react";

export default function SearchPage() {
  return (
    <Suspense fallback={<div>Loading search...</div>}>
      <SearchContent />
    </Suspense>
  );
}`,
    },
    example: {
      title: "Verifying Route Hygiene Before Release",
      language: "bash",
      code: `npm run lint
npm run build`,
      explanation:
        "Running lint and next build catches missing Suspense boundaries, broken imports, and unused variables before deployment.",
    },
    commonMistakes: [
      "Using useSearchParams() directly in a page without a <Suspense> wrapper.",
      "Testing only in dev mode and skipping next build verification.",
    ],
    keyTakeaways: [
      "Wrap search-param client components in <Suspense>.",
      "Verify every milestone with ESLint and a full production build.",
    ],
  },

  // ── Tailwind CSS (3) ──────────────────────────────────────────────────────
  {
    id: "tailwind-utility-first",
    skillSlug: "tailwind-css",
    title: "Utility-First Styling & Spacing Scale",
    explanation:
      "Tailwind CSS provides composable, single-purpose utility classes for layout, spacing, typography, and borders directly in markup, eliminating unused custom CSS rules and naming collisions.",
    keyConcepts: [
      "Spacing scale: p-4 (1rem), px-6, py-2.5, gap-4, mt-6",
      "Layout utilities: flex, grid, grid-cols-2, items-center, justify-between",
      "Surface styling: rounded-2xl, border, border-neutral-200, shadow-xs",
      "Typography: text-sm, font-semibold, tracking-tight, leading-6",
    ],
    syntaxOrFormulas: {
      label: "Utility-Styled Card",
      language: "jsx",
      code: `<div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs">
  <h3 className="text-base font-bold text-neutral-900">Card Title</h3>
  <p className="mt-2 text-sm text-neutral-600">Concise description.</p>
</div>`,
    },
    example: {
      title: "Interactive Pill Button",
      language: "jsx",
      code: `<button
  type="button"
  className="inline-flex items-center gap-2 rounded-xl bg-black px-4 py-2 text-xs font-semibold text-white transition hover:bg-neutral-800 disabled:opacity-50"
>
  Save Changes
</button>`,
      explanation:
        "State prefixes like hover: and disabled: scope visual feedback directly on the element without separate stylesheet classes.",
    },
    commonMistakes: [
      "Constructing dynamic class names with string interpolation like `bg-${color}-500` (which Tailwind's scanner cannot detect).",
      "Overusing arbitrary bracket values like p-[17px] instead of the consistent spacing scale.",
    ],
    keyTakeaways: [
      "Always write complete static class names so Tailwind includes them in the final CSS.",
      "Use the standard spacing scale for visual rhythm.",
    ],
  },
  {
    id: "tailwind-responsive-variants",
    skillSlug: "tailwind-css",
    title: "Responsive Breakpoints & State Variants",
    explanation:
      "Tailwind uses mobile-first breakpoint prefixes (sm:, md:, lg:, xl:) and interactive variants (hover:, focus-visible:, group-hover:, disabled:) to adapt components cleanly across devices.",
    keyConcepts: [
      "Unprefixed utilities apply to all screen sizes starting at mobile",
      "Breakpoint prefixes apply at min-width: sm (640px), md (768px), lg (1024px), xl (1280px)",
      "Parent group + child group-hover: coordinates hover animations across a card",
      "min-w-0 prevents flex/grid children with truncate from overflowing",
    ],
    syntaxOrFormulas: {
      label: "Mobile-First Responsive Grid",
      language: "jsx",
      code: `<div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
  {/* 1 col on mobile, 2 on tablet, 4 on wide desktop */}
</div>`,
    },
    example: {
      title: "Accessible Focus & Hover Card Link",
      language: "jsx",
      code: `<a
  href="/learn/skills/react"
  className="group flex items-center justify-between rounded-xl border border-neutral-200 p-4 transition hover:border-neutral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
>
  <span className="min-w-0 truncate font-semibold">React.js</span>
  <span className="transition-transform group-hover:translate-x-1">→</span>
</a>`,
      explanation:
        "focus-visible:ring-2 highlights keyboard tab navigation cleanly while group-hover: animates the arrow when hovering anywhere on the card.",
    },
    commonMistakes: [
      "Setting hidden md:flex without verifying how mobile users access the same navigation.",
      "Forgetting min-w-0 on flex items that contain long truncated strings.",
    ],
    keyTakeaways: [
      "Start with mobile layout classes, then layer md: and lg: adjustments.",
      "Always include focus-visible rings for keyboard accessibility.",
    ],
  },
  {
    id: "tailwind-dark-mode-theming",
    skillSlug: "tailwind-css",
    title: "Dark Mode & Semantic Color Tokens",
    explanation:
      "Tailwind v4 supports class-based dark mode via @custom-variant dark and semantic CSS variables so surfaces, borders, and text maintain accessible contrast in both Light and Dark themes.",
    keyConcepts: [
      "dark: variant activates when .dark is present on <html>",
      "Pair light surfaces with dark counterparts (bg-white dark:bg-neutral-900)",
      "Preserve contrast ratios for muted text (text-neutral-500 / dark:text-neutral-400)",
      "Avoid hardcoded colors that clash when inverted",
    ],
    syntaxOrFormulas: {
      label: "Dark Mode Token & Variant",
      language: "css",
      code: `@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));`,
    },
    example: {
      title: "High-Contrast Status Badge",
      language: "jsx",
      code: `<span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
  Published
</span>`,
      explanation:
        "Adjusting both background opacity and text lightness keeps status badges legible in both light and dark modes.",
    },
    commonMistakes: [
      "Forgetting dark: styles on borders, inputs, or modal backdrops.",
      "Using pure #000000 text inside dark containers.",
    ],
    keyTakeaways: [
      "Test every new surface, badge, and input in both Light and Dark themes.",
      "Use semantic tokens or paired dark: utilities for consistent contrast.",
    ],
  },
];
