import Link from "next/link";
import {
  ArrowRight,
  Map,
  BarChart3,
  FileText,
  Settings,
  ShieldCheck,
  MessageSquare,
} from "lucide-react";
import LandingNavbar from "@/components/marketing/navbar/LandingNavbar";
import Footer from "@/components/marketing/footer/Footer";
import SupportFaq from "@/components/marketing/support/SupportFaq";

export const metadata = {
  title: "Support — BuildStack",
  description:
    "Help Center, platform guides, troubleshooting FAQs, and BuildStack policies.",
};

const quickGuides = [
  {
    icon: Map,
    title: "How Roadmaps Work",
    description:
      "Enroll in role-based tracks, mark topics complete module by module, and earn completion badges.",
    href: "/learn/roadmaps",
    cta: "Browse Roadmaps",
  },
  {
    icon: BarChart3,
    title: "Dashboard & Streaks",
    description:
      "View active roadmaps, logged learning time, skill progress, and daily streak history.",
    href: "/dashboard",
    cta: "Open Dashboard",
  },
  {
    icon: FileText,
    title: "Notes & Bookmarks",
    description:
      "Organize saved skills, roadmaps, and searchable study notes in your personal workspace.",
    href: "/notes",
    cta: "Open Notes",
  },
  {
    icon: Settings,
    title: "Account & Security",
    description:
      "Manage profile details, social links, notification preferences, and account password.",
    href: "/settings",
    cta: "Account Settings",
  },
];

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <LandingNavbar />

      <main>
        {/* Header */}
        <section className="border-b border-neutral-100 bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-6 text-center lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Help & Support
            </p>
            <h1 className="mt-3 text-4xl font-black tracking-tight text-neutral-900 sm:text-5xl">
              How can we help?
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-neutral-600">
              Explore quick guides on using BuildStack, review common troubleshooting questions, or reach out through our contact form.
            </p>
          </div>
        </section>

        {/* Quick Guides */}
        <section id="roadmaps" className="bg-neutral-50/50 py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Getting Started
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
                  Platform Guides
                </h2>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-900 transition hover:text-neutral-600"
              >
                <MessageSquare className="h-4 w-4" />
                Contact Support
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {quickGuides.map(({ icon: Icon, title, description, href, cta }) => (
                <div
                  key={title}
                  className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 text-neutral-900">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-neutral-900">{title}</h3>
                    <p className="mt-2 text-xs leading-5 text-neutral-600 sm:text-sm sm:leading-6">
                      {description}
                    </p>
                  </div>

                  <Link
                    href={href}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-900 hover:underline"
                  >
                    {cta}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section id="faq" className="border-t border-neutral-100 bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Troubleshooting
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
                Common Questions
              </h2>
            </div>

            <div className="mt-10">
              <SupportFaq />
            </div>
          </div>
        </section>

        {/* Policies & Legal Summary */}
        <section className="border-t border-neutral-100 bg-neutral-50/50 py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-900">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Policies
                </p>
                <h2 className="text-xl font-bold text-neutral-900">
                  Platform Policies & Terms
                </h2>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              <article
                id="privacy"
                className="scroll-mt-24 rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs"
              >
                <h3 className="text-base font-bold text-neutral-900">Privacy Policy</h3>
                <p className="mt-2 text-sm leading-6 text-neutral-600">
                  BuildStack uses Firebase Authentication to verify your identity and stores only the profile details, roadmap progress, bookmarks, notes, and quiz attempts you create in your workspace.
                </p>
              </article>

              <article
                id="terms"
                className="scroll-mt-24 rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs"
              >
                <h3 className="text-base font-bold text-neutral-900">Terms of Service</h3>
                <p className="mt-2 text-sm leading-6 text-neutral-600">
                  BuildStack is provided for personal developer education and skill tracking. You retain ownership of the notes and profile information you save while respecting platform usage limits.
                </p>
              </article>

              <article
                id="cookies"
                className="scroll-mt-24 rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs"
              >
                <h3 className="text-base font-bold text-neutral-900">Cookies & Session State</h3>
                <p className="mt-2 text-sm leading-6 text-neutral-600">
                  Authentication tokens and session state are managed securely via Firebase Auth SDK in your browser to keep you signed in across protected learning routes.
                </p>
              </article>

              <article
                id="refund"
                className="scroll-mt-24 rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs"
              >
                <h3 className="text-base font-bold text-neutral-900">Access & Billing</h3>
                <p className="mt-2 text-sm leading-6 text-neutral-600">
                  Core BuildStack V1 features—including roadmaps, skills, practice checks, quizzes, notes, and dashboard tracking—are currently free with no paid subscriptions active.
                </p>
              </article>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
