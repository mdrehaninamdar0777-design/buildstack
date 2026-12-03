"use client";

import Link from "next/link";
import { TechIcon } from "@/components/shared";
import { Map as MapIcon } from "lucide-react";
import { starterRoadmaps } from "./home.data";
import { useUserProfile } from "@/hooks/useUserProfile";

export default function RecommendedRoadmaps() {
  const { dbProfile } = useUserProfile();
  const enrolledMap = new Map(
    (dbProfile?.enrolledRoadmaps || []).map((r) => [r.roadmapId, r.progress || 0])
  );

  return (
    <section className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-4 shadow-xs sm:p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-neutral-100 text-neutral-800">
            <MapIcon className="h-4 w-4" />
          </div>

          <h2 className="text-lg font-bold tracking-tight text-neutral-900">
            Recommended Roadmaps
          </h2>
        </div>

        <Link
          href="/learn/roadmaps"
          className="text-xs font-semibold text-neutral-600 transition hover:text-black"
        >
          View all
        </Link>
      </div>

      <div className="mt-6 grid divide-y divide-neutral-100 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {starterRoadmaps.map((roadmap) => {
          const progress = enrolledMap.get(roadmap.slug) || 0;
          return (
            <div
              key={roadmap.slug}
              className="px-0 py-4 first:pt-0 last:pb-0 sm:px-4 sm:py-3 sm:first:pl-0 sm:last:pr-0"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-neutral-100 bg-neutral-50 p-2 shadow-2xs">
                  <TechIcon
                    name={roadmap.technologies?.[0] || "Code2"}
                    className="h-full w-full"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <Link
                    href={`/learn/roadmaps/${roadmap.slug}`}
                    className="block break-words text-sm font-bold leading-snug text-neutral-900 hover:underline"
                  >
                    {roadmap.title}
                  </Link>

                  <span className="mt-1.5 inline-block rounded-full bg-neutral-100 px-2.5 py-0.5 text-[11px] font-medium text-neutral-600">
                    {roadmap.level}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between text-xs text-neutral-600">
                <span>{roadmap.duration}</span>
                <span className="font-semibold text-neutral-900">
                  {progress}%
                </span>
              </div>

              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-neutral-100">
                <div
                  className="h-full rounded-full bg-black transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
