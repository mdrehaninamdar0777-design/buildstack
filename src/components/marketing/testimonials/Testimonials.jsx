import { Map, BookOpen, Brain } from "lucide-react";
import { curriculumHighlights } from "./testimonials.data";

const icons = {
  1: Map,
  2: BookOpen,
  3: Brain,
};

export default function Testimonials() {
  return (
    <section className="w-full bg-white px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 text-center">
          <p className="text-sm font-medium uppercase tracking-wide text-neutral-500">
            Inside BuildStack
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-neutral-900 lg:text-4xl">
            Everything Structured for Consistent Progress
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-neutral-600">
            Explore a unified curriculum connecting domains, roadmaps, curated resources,
            study notes, quizzes, and practice challenges.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {curriculumHighlights.map((item) => {
            const Icon = icons[item.id] || BookOpen;
            return (
              <article
                key={item.id}
                className="rounded-2xl border border-neutral-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-lg"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-900">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold text-neutral-700">
                    {item.badge}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-neutral-900">
                  {item.title}
                </h3>

                <p className="mt-1 text-xs font-semibold text-neutral-500">
                  {item.subtitle}
                </p>

                <p className="mt-4 text-sm leading-6 text-neutral-600">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
