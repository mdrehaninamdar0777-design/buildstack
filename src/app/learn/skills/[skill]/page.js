"use client";

import { use, useEffect, useMemo, useState } from "react";
import Link from "next/link";

import {
  SkillDetailHeader,
  SkillOverviewCards,
  SkillResourceTabs,
  NotesSection,
  SkillResourceCards,
  SkillComingSoon,
  SkillNavigation,
  QuizRunner,
  PracticeRunner,
  ResourceCatalogTab,
} from "@/components/learn/skills";

import { getSkillBySlug } from "@/data/learn/skills.data";
import { getResourceCountsBySkill } from "@/data/learn/resources.data";
import { getStudyNotesBySkill } from "@/data/learn/studyNotes.data";
import { getQuizCounts, getPracticeCounts } from "@/lib/api";

export default function SkillDetailPage({ params }) {
  const { skill: slug } = use(params);

  const [activeTab, setActiveTab] = useState("notes");
  const [quizCount, setQuizCount] = useState(undefined);
  const [practiceCount, setPracticeCount] = useState(undefined);

  const skill = getSkillBySlug(slug);

  useEffect(() => {
    if (!skill?.slug) return;
    let cancelled = false;

    Promise.allSettled([
      getQuizCounts({ skillSlug: skill.slug }),
      getPracticeCounts({ skillSlug: skill.slug }),
    ]).then(([quizRes, practiceRes]) => {
      if (cancelled) return;
      if (
        quizRes.status === "fulfilled" &&
        typeof quizRes.value?.questionCount === "number"
      ) {
        setQuizCount(quizRes.value.questionCount);
      }
      if (
        practiceRes.status === "fulfilled" &&
        typeof practiceRes.value?.count === "number"
      ) {
        setPracticeCount(practiceRes.value.count);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [skill?.slug]);
  const skillNotes = useMemo(
    () => (skill ? getStudyNotesBySkill(skill.slug) : []),
    [skill]
  );
  const resourceCounts = useMemo(() => {
    if (!skill) return null;
    return {
      ...getResourceCountsBySkill(skill.slug),
      notes: skillNotes.length,
      quiz: quizCount,
      practice: practiceCount,
    };
  }, [skill, skillNotes.length, quizCount, practiceCount]);

  const handleSelectResourceTab = (tabId) => {
    setActiveTab(tabId);
    const section = document.getElementById("skill-resources");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  if (!skill) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <h1 className="text-3xl font-bold text-neutral-900">
          Skill Not Found
        </h1>

        <p className="mt-2 text-neutral-500">
          The requested skill could not be found.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 sm:py-8 lg:px-10">

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-2 text-sm text-neutral-500"
      >
        <Link href="/learn" className="transition hover:text-neutral-900">
          Learn
        </Link>
        <span aria-hidden="true">›</span>
        <Link href="/learn/skills" className="transition hover:text-neutral-900">
          Skills
        </Link>
        <span aria-hidden="true">›</span>
        <span aria-current="page" className="font-medium text-neutral-900">
          {skill.name}
        </span>
      </nav>

      {/* Header */}
      <SkillDetailHeader
        skill={skill}
        onResumeLearning={() => handleSelectResourceTab("notes")}
      />

      {/* Overview */}
      {skill.overview && (
        <div className="mt-4">
          <SkillOverviewCards skill={skill} />
        </div>
      )}

      {/* Resources */}
      <section
        id="skill-resources"
        className="mt-4 scroll-mt-24 overflow-hidden rounded-2xl border border-neutral-200 bg-white"
      >
        <SkillResourceTabs
          activeTab={activeTab}
          onChange={setActiveTab}
          counts={resourceCounts}
        />

        {activeTab === "notes" && (
          <NotesSection key={skill.slug} notes={skillNotes} />
        )}

        {activeTab === "documentation" && (
          <ResourceCatalogTab skillSlug={skill.slug} type="documentation" />
        )}

        {activeTab === "videos" && (
          <ResourceCatalogTab skillSlug={skill.slug} type="video" />
        )}

        {activeTab === "quiz" && (
          <QuizRunner
            skillSlug={skill.slug}
            skillTitle={skill.name}
            onCountLoaded={setQuizCount}
          />
        )}

        {activeTab === "practice" && (
          <PracticeRunner
            skillSlug={skill.slug}
            skillTitle={skill.name}
            onCountLoaded={setPracticeCount}
          />
        )}
      </section>

      {/* Resource cards */}
      <div className="mt-4">
        <SkillResourceCards
          skill={skill}
          counts={resourceCounts}
          onSelectTab={handleSelectResourceTab}
        />
      </div>

      {/* Coming soon */}
      <SkillComingSoon />

      {/* Navigation */}
      <SkillNavigation skill={skill} />
    </div>
  );
}