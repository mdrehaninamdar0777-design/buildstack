"use client";

import { use, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import {
  DomainHeader,
  DomainFilters,
  TechnologySection,
} from "@/components/learn/domains";

import {
  getDomainBySlug,
  getDomainTechnologies,
} from "@/data/learn/domains.data";

const SECTION_TITLES = {
  Frontend: "Frontend Development",
  Backend: "Backend Development",
  Database: "Database & Storage",
  Tools: "Tools & Workflow",
  Languages: "Programming Languages",
  "Core CS": "Core Computer Science",
  Foundations: "Core Foundations",
  "AI & ML": "AI & Machine Learning",
  Frameworks: "Frameworks & Libraries",
  Libraries: "Data Science Libraries",
  Visualization: "Data Visualization",
  "Data & Analytics": "Data & Querying",
};

export default function DomainDetailPage({ params }) {
  const { domain: slug } = use(params);

  const domain = getDomainBySlug(slug);
  const technologies = useMemo(
    () => (domain ? getDomainTechnologies(domain.slug) : []),
    [domain]
  );

  const [activeFilter, setActiveFilter] = useState("All");
  const [sort, setSort] = useState("default");

  const filteredTechnologies = useMemo(() => {
    let list = technologies;

    if (activeFilter && activeFilter !== "All") {
      list = technologies.filter((item) => item.category === activeFilter);
    }

    if (sort === "name") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sort === "difficulty") {
      const rank = { Beginner: 0, Intermediate: 1, Advanced: 2 };
      return [...list].sort(
        (a, b) =>
          (rank[a.difficulty] ?? 99) - (rank[b.difficulty] ?? 99) ||
          a.name.localeCompare(b.name)
      );
    }

    return list;
  }, [activeFilter, sort, technologies]);

  const groupedSections = useMemo(() => {
    const groups = new Map();
    for (const item of filteredTechnologies) {
      const key = item.category || "Technologies";
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item);
    }
    return Array.from(groups.entries()).map(([key, items]) => ({
      key,
      title: SECTION_TITLES[key] || key,
      items,
    }));
  }, [filteredTechnologies]);

  if (!domain) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <h1 className="text-3xl font-bold text-neutral-900">
          Domain Not Found
        </h1>

        <p className="mt-2 text-neutral-500">
          The requested learning domain is not currently available.
        </p>

        <Link
          href="/learn/domains"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Domains
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1400px] px-6 py-8 lg:px-10">
      <DomainHeader domain={domain} />

      <div className="mt-6">
        <DomainFilters
          mode="detail"
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          technologies={technologies}
          sort={sort}
          onSortChange={setSort}
        />
      </div>

      {groupedSections.map((section) => (
        <div key={section.key} className="mt-4">
          <TechnologySection
            title={section.title}
            sectionKey={section.key}
            count={section.items.length}
            technologies={section.items}
          />
        </div>
      ))}

      {filteredTechnologies.length === 0 && (
        <div className="mt-6 rounded-2xl border border-dashed border-neutral-300 bg-white px-6 py-16 text-center">
          <h2 className="text-lg font-semibold text-neutral-900">
            No technologies found
          </h2>

          <p className="mt-2 text-sm text-neutral-500">
            Try another category or reset the filter.
          </p>

          {activeFilter && activeFilter !== "All" && (
            <button
              type="button"
              onClick={() => setActiveFilter("All")}
              className="mt-5 inline-flex items-center justify-center rounded-xl bg-black px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-neutral-800"
            >
              Show All Technologies
            </button>
          )}
        </div>
      )}
    </div>
  );
}
