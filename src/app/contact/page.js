import Link from "next/link";
import { ArrowRight, HelpCircle, MessageSquare, Compass } from "lucide-react";
import LandingNavbar from "@/components/marketing/navbar/LandingNavbar";
import Footer from "@/components/marketing/footer/Footer";
import ContactForm from "@/components/marketing/contact/ContactForm";

export const metadata = {
  title: "Contact — BuildStack",
  description:
    "Get in touch with BuildStack for product feedback, bug reports, or platform questions.",
};

export default async function ContactPage({ searchParams }) {
  const params = await searchParams;
  const initialTopic = typeof params?.topic === "string" ? params.topic : "general";

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <LandingNavbar />

      <main>
        {/* Header */}
        <section className="border-b border-neutral-100 bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-6 text-center lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Contact
            </p>
            <h1 className="mt-3 text-4xl font-black tracking-tight text-neutral-900 sm:text-5xl">
              We&apos;d love to hear from you
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-neutral-600">
              Have feedback on a roadmap, encountered a bug, or want to suggest an improvement? Use the form below or browse our Support Center for quick answers.
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="bg-neutral-50/50 py-14 sm:py-20">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 lg:grid-cols-12 lg:px-8">
            {/* Sidebar Info Cards */}
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 text-neutral-900">
                  <HelpCircle className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-base font-bold text-neutral-900">
                  Need Troubleshooting Help?
                </h2>
                <p className="mt-2 text-sm leading-6 text-neutral-600">
                  Check the Support Center for answers on authentication, progress tracking, quizzes, and account settings.
                </p>
                <Link
                  href="/support"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-900 hover:underline"
                >
                  Open Support Center
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 text-neutral-900">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-base font-bold text-neutral-900">
                  Feedback & Roadmap Suggestions
                </h2>
                <p className="mt-2 text-sm leading-6 text-neutral-600">
                  Your feedback helps prioritize upcoming skills, practice questions, and workflow improvements across BuildStack.
                </p>
              </div>

              <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 text-neutral-900">
                  <Compass className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-base font-bold text-neutral-900">
                  Explore the Platform
                </h2>
                <p className="mt-2 text-sm leading-6 text-neutral-600">
                  Browse structured roadmaps or learn more about how BuildStack is designed.
                </p>
                <div className="mt-4 flex flex-wrap gap-4">
                  <Link
                    href="/learn/roadmaps"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-900 hover:underline"
                  >
                    Roadmaps
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-900 hover:underline"
                  >
                    About BuildStack
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7">
              <ContactForm initialTopic={initialTopic} />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
