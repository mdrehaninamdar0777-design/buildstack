"use client";

import Link from "next/link";
import { useUserProfile } from "@/hooks/useUserProfile";

export default function TodaysGoal() {
  const { dbProfile } = useUserProfile();
  const enrolled = dbProfile?.enrolledRoadmaps || [];
  const activeRoadmap = enrolled[0] || null;
  const progress = activeRoadmap?.progress || 0;
  const streakDays = dbProfile?.learningStats?.streakDays || 0;

  const title = activeRoadmap
    ? `Continue ${activeRoadmap.title}`
    : "Begin Your First Lesson";
  const description = activeRoadmap
    ? "Complete your next roadmap lesson or test your understanding with a skill quiz."
    : "Pick a domain, study a topic, and complete a lesson to build your learning streak.";
  const href = activeRoadmap
    ? `/learn/roadmaps/${activeRoadmap.roadmapId}`
    : "/learn";

  return (
    <section className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="flex items-center gap-3">
        <span className="text-2xl">🎯</span>

        <h2 className="text-lg font-bold text-neutral-900">
          Today&apos;s Focus
        </h2>
      </div>

      <div className="mt-7 grid items-center gap-6 sm:grid-cols-[1fr_auto]">
        <div className="min-w-0">
          <h3 className="text-base font-bold text-neutral-900 truncate">
            {title}
          </h3>

          <p className="mt-2 max-w-md text-sm leading-6 text-neutral-600">
            {description}
          </p>

          <p className="mt-6 text-sm text-neutral-600">
            🔥 &nbsp; Current Streak: {streakDays} {streakDays === 1 ? "day" : "days"}
          </p>
        </div>

        <div className="flex flex-col items-center gap-5">
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full border-[7px] border-emerald-500">
            <span className="text-lg font-bold text-neutral-900">
              {progress}%
            </span>
          </div>

          <Link
            href={href}
            className="inline-flex items-center justify-center rounded-xl bg-black px-7 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800"
          >
            {activeRoadmap ? "Continue" : "Start Learning"}
          </Link>
        </div>
      </div>
    </section>
  );
}
