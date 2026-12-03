"use client";

import Link from "next/link";
import { TechIcon } from "@/components/shared";
import { Sparkles, ArrowRight, BookOpen, Calendar, Map } from "lucide-react";
import { useUserProfile } from "@/hooks/useUserProfile";
import { getRoadmapBySlug } from "@/data/learn/roadmaps.data";

export default function ContinueLearning() {
  const { dbProfile } = useUserProfile();
  const enrolled = dbProfile?.enrolledRoadmaps || [];

  const activeRoadmap =
    enrolled.length > 0
      ? [...enrolled].sort(
          (a, b) =>
            new Date(b.lastAccessedAt || b.enrolledAt || 0) -
            new Date(a.lastAccessedAt || a.enrolledAt || 0)
        )[0]
      : null;

  const catalogRoadmap = activeRoadmap
    ? getRoadmapBySlug(activeRoadmap.roadmapId)
    : null;

  const completedCount = activeRoadmap?.completedLessons?.length || 0;
  const totalCount =
    activeRoadmap?.totalLessons || catalogRoadmap?.lessonsCount || 0;
  const progress = activeRoadmap?.progress || 0;
  const lastAccessed = activeRoadmap?.lastAccessedAt
    ? new Date(activeRoadmap.lastAccessedAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })
    : "Not started yet";

  if (!activeRoadmap) {
    return (
      <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs lg:p-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4 sm:gap-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-neutral-200 bg-neutral-50 text-neutral-900">
              <Map className="h-6 w-6" />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Continue Learning
              </span>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-neutral-900">
                No active roadmap enrolled yet
              </h2>
              <p className="mt-1.5 max-w-xl text-sm text-neutral-600">
                Choose one of our 6 structured career roadmaps to track your lessons,
                progress, and learning streak.
              </p>
            </div>
          </div>

          <Link
            href="/learn/roadmaps"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-black px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
          >
            <span>Browse Roadmaps</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-4 shadow-xs sm:p-6 lg:p-8">
      <div className="grid items-center gap-6 lg:grid-cols-[120px_1fr_auto] xl:grid-cols-[140px_1fr_auto_240px]">
        {/* Tech Logo Icon */}
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-neutral-200 bg-neutral-50 p-3 shadow-2xs sm:h-24 sm:w-24 sm:p-4 lg:h-32 lg:w-32 lg:p-5">
          <TechIcon
            name={catalogRoadmap?.technologies?.[0] || "Code2"}
            className="h-full w-full"
          />
        </div>

        {/* Content */}
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-50 text-amber-500">
              <Sparkles className="h-3.5 w-3.5 fill-amber-500" />
            </span>

            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Continue Learning
            </span>
          </div>

          <h2 className="mt-2 truncate text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
            {activeRoadmap.title || catalogRoadmap?.title}
          </h2>

          <p className="mt-2 text-sm text-neutral-600">
            Level:{" "}
            <span className="font-semibold text-neutral-900">
              {activeRoadmap.level || catalogRoadmap?.level || "Beginner"}
            </span>
          </p>

          <div className="mt-4 flex items-center gap-4">
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-neutral-100">
              <div
                className="h-full rounded-full bg-black transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>

            <span className="text-base font-bold text-neutral-900">
              {progress}%
            </span>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-neutral-600 sm:gap-6">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-neutral-400" />
              <div>
                <span className="text-neutral-400">Lessons: </span>
                <span className="font-semibold text-neutral-900">
                  {completedCount} / {totalCount}
                </span>
              </div>
            </div>

            <div className="hidden h-4 w-px bg-neutral-200 sm:block" />

            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-neutral-400" />
              <div>
                <span className="text-neutral-400">Last Activity: </span>
                <span className="font-semibold text-neutral-900">
                  {lastAccessed}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Button */}
        <Link
          href={`/learn/roadmaps/${activeRoadmap.roadmapId}`}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-black px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
        >
          <span>Resume Learning</span>
          <ArrowRight className="h-4 w-4" />
        </Link>

        {/* Overview Card */}
        <div className="hidden rounded-xl border border-neutral-100 bg-neutral-50 p-4 xl:block">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-200 bg-white p-1">
              <TechIcon
                name={catalogRoadmap?.technologies?.[0] || "Code2"}
                className="h-full w-full"
              />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-neutral-900">Active Roadmap</p>
              <p className="truncate text-[11px] text-neutral-500">
                {catalogRoadmap?.duration || "Self-paced"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
