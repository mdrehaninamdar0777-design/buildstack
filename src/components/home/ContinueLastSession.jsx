"use client";

import Link from "next/link";
import { Clock, ArrowRight, BookOpen } from "lucide-react";
import { useUserProfile } from "@/hooks/useUserProfile";

export default function ContinueLastSession() {
  const { dbProfile } = useUserProfile();
  const recent = (dbProfile?.recentActivity || []).slice(0, 3);

  return (
    <section className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-4 shadow-xs sm:p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-neutral-100 text-neutral-800">
            <Clock className="h-4 w-4" />
          </div>

          <h2 className="text-lg font-bold tracking-tight text-neutral-900">
            Recent Learning Activity
          </h2>
        </div>

        <Link
          href="/dashboard"
          className="text-xs font-semibold text-neutral-600 transition hover:text-black"
        >
          View all
        </Link>
      </div>

      {recent.length > 0 ? (
        <div className="mt-6 divide-y divide-neutral-100">
          {recent.map((activity, idx) => (
            <div
              key={`${activity.title}-${idx}`}
              className="flex items-center gap-3.5 py-3 first:pt-0 last:pb-0"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-neutral-100 bg-neutral-50 text-neutral-700">
                <BookOpen className="h-4 w-4" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-neutral-900">
                  {activity.title}
                </p>

                <p className="mt-0.5 truncate text-xs text-neutral-500 capitalize">
                  {activity.type || "activity"} • {activity.time || "Recently"}
                </p>
              </div>

              <Link
                href="/dashboard"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-neutral-200 px-3 py-1.5 text-xs font-semibold text-neutral-900 transition hover:bg-neutral-50"
              >
                <span>View</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-6 flex flex-col items-center justify-center rounded-xl border border-dashed border-neutral-200 px-4 py-8 text-center">
          <p className="text-sm font-medium text-neutral-700">
            No recent learning activity yet
          </p>
          <p className="mt-1 text-xs text-neutral-500">
            Enroll in a roadmap, complete lessons, or take a quiz to see your activity here.
          </p>
          <Link
            href="/learn"
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-black px-4 py-2 text-xs font-semibold text-white transition hover:bg-neutral-800"
          >
            <span>Explore Learn</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}
    </section>
  );
}
