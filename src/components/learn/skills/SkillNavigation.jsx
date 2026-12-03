import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getPublishedSkills } from "@/data/learn/skills.data";

export default function SkillNavigation({ skill }) {
  const published = getPublishedSkills();
  const currentIndex = published.findIndex((s) => s.slug === skill.slug);

  const prevSkill =
    skill.previousSkill ||
    (currentIndex > 0 ? published[currentIndex - 1] : null);
  const nextSkill =
    skill.nextSkill ||
    (currentIndex >= 0 && currentIndex < published.length - 1
      ? published[currentIndex + 1]
      : null);

  if (!prevSkill && !nextSkill) return null;

  return (
    <div className="mt-4 grid gap-4 md:grid-cols-2">
      {prevSkill ? (
        <Link
          href={`/learn/skills/${prevSkill.slug}`}
          className="flex min-w-0 items-center justify-between rounded-2xl border border-neutral-200 bg-white px-4 py-4 transition hover:border-neutral-300 sm:px-5 sm:py-5"
        >
          <div className="flex min-w-0 items-center gap-3">
            <ArrowLeft className="h-5 w-5 shrink-0" />

            <div className="min-w-0">
              <p className="text-xs text-neutral-500">Previous</p>

              <p className="mt-1 truncate font-semibold text-neutral-900">
                {prevSkill.name}
              </p>
            </div>
          </div>
        </Link>
      ) : (
        <div className="hidden md:block" />
      )}

      {nextSkill && (
        <Link
          href={`/learn/skills/${nextSkill.slug}`}
          className="flex min-w-0 items-center justify-between rounded-2xl border border-neutral-200 bg-white px-4 py-4 transition hover:border-neutral-300 sm:px-5 sm:py-5"
        >
          <div className="ml-auto min-w-0 text-right">
            <div className="flex items-center justify-end gap-3">
              <div className="min-w-0">
                <p className="text-xs text-neutral-500">Next</p>

                <p className="mt-1 truncate font-semibold text-neutral-900">
                  {nextSkill.name}
                </p>
              </div>

              <ArrowRight className="h-5 w-5 shrink-0" />
            </div>
          </div>
        </Link>
      )}
    </div>
  );
}
