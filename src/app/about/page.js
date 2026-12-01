import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Layers,
  CheckCircle2,
  Bookmark,
  FileText,
  BarChart3,
  HelpCircle,
} from "lucide-react";
import LandingNavbar from "@/components/marketing/navbar/LandingNavbar";
import Footer from "@/components/marketing/footer/Footer";
import { Button } from "@/components/ui";

export const metadata = {
  title: "About — BuildStack",
  description:
    "Learn how BuildStack helps developers master software engineering through structured roadmaps, curated resources, interactive practice, and progress tracking.",
};

const pillars = [
  {
    icon: Compass,
    title: "Structured Learning Paths",
    description:
      "Clear, role-based roadmaps organize complex ecosystems into sequential milestones so you always know what to study next.",
  },
  {
    icon: Layers,
    title: "Curated Skills & Domains",
    description:
      "Browse focused technology domains and individual skill pages paired with official documentation, core concepts, and practical guidance.",
  },
  {
    icon: CheckCircle2,
    title: "Quizzes & Applied Practice",
    description:
      "Test conceptual understanding with timed skill quizzes and practice problems that validate answers and explain the reasoning behind each solution.",
  },
  {
    icon: BarChart3,
    title: "Unified Progress Workspace",
    description:
      "Track completed lessons, active roadmaps, study streaks, personal notes, and saved bookmarks from a single authenticated dashboard.",
  },
];

const workspaceTools = [
  {
    icon: FileText,
    title: "Personal Notes",
    description: "Capture takeaways tied to specific skills, lessons, or roadmaps with searchable tags.",
    href: "/notes",
    cta: "Open Notes",
  },
  {
    icon: Bookmark,
    title: "Saved Bookmarks",
    description: "Keep your essential roadmaps, skills, and learning resources organized in one place.",
    href: "/learn/bookmarks",
    cta: "View Bookmarks",
  },
  {
    icon: HelpCircle,
    title: "Help & Support",
    description: "Find answers about account setup, progress tracking, and platform usage.",
    href: "/support",
    cta: "Visit Support",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <LandingNavbar />

      <main>
        {/* Hero */}
        <section className="border-b border-neutral-100 bg-white py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-5xl px-6 text-center lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              About BuildStack
            </p>
            <h1 className="mt-3 text-4xl font-black tracking-tight text-neutral-900 sm:text-5xl">
              Built to bring clarity to developer learning.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-neutral-600 sm:text-lg sm:leading-8">
              Learning software development often means piecing together scattered tutorials without knowing what comes next. BuildStack brings roadmaps, skill guides, practice checks, notes, and progress tracking into one focused workspace.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button href="/learn/roadmaps" className="px-6 py-3 text-sm">
                Explore Roadmaps
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button href="/signup" variant="secondary" className="px-6 py-3 text-sm">
                Create Free Account
              </Button>
            </div>
          </div>
        </section>

        {/* Core Pillars */}
        <section className="bg-neutral-50/50 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Platform Principles
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
                Everything needed to stay consistent
              </h2>
              <p className="mt-3 text-sm leading-6 text-neutral-600 sm:text-base">
                Every workflow inside BuildStack is designed to reduce friction between discovering a topic, practicing it, and measuring your growth over time.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {pillars.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs transition hover:border-neutral-300 sm:p-8"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-900">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-neutral-900">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-neutral-600">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Workspace Integration */}
        <section className="border-t border-neutral-100 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Inside the App
                </p>
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
                  Explore your learning toolkit
                </h2>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-900 transition hover:text-neutral-600"
              >
                Have a question? Contact us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {workspaceTools.map(({ icon: Icon, title, description, href, cta }) => (
                <div
                  key={title}
                  className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 text-neutral-900">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-neutral-900">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-neutral-600">{description}</p>
                  </div>

                  <Link
                    href={href}
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-900 hover:underline"
                  >
                    {cta}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
