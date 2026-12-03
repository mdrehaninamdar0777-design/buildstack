"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BarChart3,
  BookOpen,
  Clock3,
  Folder,
  Bookmark,
  Play,
  Check,
  Loader2,
} from "lucide-react";
import { TechIcon } from "@/components/shared";
import { useAuth } from "@/contexts/AuthContext";
import { getBookmarks, addBookmark, removeBookmark } from "@/lib/api";

export default function SkillDetailHeader({ skill, onResumeLearning }) {
  const { user } = useAuth();
  const router = useRouter();
  const bookmarkId = `skill-${skill.slug}`;

  const [isBookmarked, setIsBookmarked] = useState(false);
  const [bookmarkBusy, setBookmarkBusy] = useState(false);

  useEffect(() => {
    if (!user) return;
    let active = true;

    getBookmarks()
      .then((res) => {
        if (!active || !res?.success) return;
        const found = (res.bookmarks || []).some(
          (b) => b.id === bookmarkId || b.id === skill.slug || b.href === `/learn/skills/${skill.slug}`
        );
        setIsBookmarked(found);
      })
      .catch((err) => {
        console.error("[SkillDetailHeader] Failed to load bookmarks:", err);
      });

    return () => {
      active = false;
    };
  }, [user, bookmarkId, skill.slug]);

  const handleToggleBookmark = async () => {
    if (!user) {
      router.push("/login");
      return;
    }
    if (bookmarkBusy) return;

    const nextState = !isBookmarked;
    setIsBookmarked(nextState);
    setBookmarkBusy(true);

    try {
      if (nextState) {
        await addBookmark({
          id: bookmarkId,
          type: "skill",
          title: skill.name,
          category: skill.category || "",
          level: skill.level || "",
          progress: skill.progress || 0,
          href: `/learn/skills/${skill.slug}`,
        });
      } else {
        await removeBookmark(bookmarkId);
      }
    } catch (err) {
      console.error("[SkillDetailHeader] Bookmark toggle failed:", err);
      setIsBookmarked(!nextState);
    } finally {
      setBookmarkBusy(false);
    }
  };

  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-xs sm:p-6 lg:p-8">
      <div className="grid gap-6 sm:gap-8 xl:grid-cols-[1fr_320px]">
        <div className="min-w-0">
          <div className="flex items-start gap-4 sm:gap-5">
            {/* Tech Logo */}
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-neutral-200 bg-neutral-50 p-3 shadow-2xs sm:h-24 sm:w-24 sm:p-4">
              <TechIcon name={skill.name} className="h-full w-full" />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
                  {skill.name}
                </h1>

                {/* Verified Badge */}
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-neutral-900 text-white" title="Verified Skill">
                  <Check className="h-3 w-3 stroke-[3]" />
                </span>
              </div>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-neutral-600 sm:text-base sm:leading-7">
                {skill.description}
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-5 border-t border-neutral-100 pt-6 md:grid-cols-4">
            <Stat
              icon={BarChart3}
              label="Difficulty"
              value={skill.level}
            />

            <Stat
              icon={Clock3}
              label="Estimated Time"
              value={skill.duration}
            />

            <Stat
              icon={BookOpen}
              label="Lessons"
              value={skill.lessons}
            />

            <Stat
              icon={Folder}
              label="Category"
              value={skill.category}
            />
          </div>
        </div>

        {/* Progress box */}
        <div className="flex min-w-0 flex-col justify-between rounded-xl border border-neutral-100 bg-neutral-50/50 p-4 sm:p-5 xl:border-0 xl:bg-transparent xl:p-0">
          <div>
            <p className="text-xs font-medium text-neutral-500">
              Your Progress
            </p>

            <p className="mt-1 text-3xl font-bold text-neutral-950 sm:text-4xl">
              {skill.progress}%
            </p>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-neutral-200">
              <div
                className="h-full rounded-full bg-black transition-all duration-500"
                style={{ width: `${skill.progress}%` }}
              />
            </div>

            <p className="mt-2 text-xs text-neutral-500">
              {Math.round((skill.lessons * skill.progress) / 100)} /{" "}
              {skill.lessons} lessons completed
            </p>
          </div>

          <div className="mt-5 space-y-2.5">
            <button
              type="button"
              onClick={onResumeLearning}
              className="flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-black text-xs font-semibold text-white transition hover:bg-neutral-800"
            >
              <Play className="h-3.5 w-3.5 fill-white" />
              Resume Learning
            </button>

            <button
              type="button"
              onClick={handleToggleBookmark}
              disabled={bookmarkBusy}
              aria-pressed={isBookmarked}
              className={`flex h-10 w-full items-center justify-center gap-2 rounded-xl border text-xs font-semibold transition disabled:opacity-60 ${isBookmarked
                ? "border-neutral-900 bg-neutral-900 text-white hover:bg-neutral-800"
                : "border-neutral-200 bg-white text-neutral-900 hover:bg-neutral-50"
                }`}
            >
              {bookmarkBusy ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? "fill-current" : ""}`} />
              )}
              {isBookmarked ? "Bookmarked" : "Bookmark"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-neutral-50 text-neutral-600 border border-neutral-100">
        <Icon className="h-4 w-4 text-neutral-700" />
      </div>

      <div className="min-w-0">
        <p className="text-[11px] font-medium text-neutral-400">{label}</p>
        <p className="truncate text-xs font-semibold text-neutral-900 sm:text-sm">{value}</p>
      </div>
    </div>
  );
}