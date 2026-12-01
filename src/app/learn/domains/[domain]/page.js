"use client";

import { use, useMemo, useState } from "react";

import {
  DomainHeader,
  DomainFilters,
  TechnologySection,
} from "@/components/learn/domains";

import {
  domains,
  domainTechnologies,
} from "@/data/learn/domains.data";

export default function DomainDetailPage({ params }) {
  const { domain: slug } = use(params);

  const domain = domains.find(
    (item) => item.slug === slug
  );

  const technologies = useMemo(() => domainTechnologies[slug] || [], [slug]);

  const [activeFilter, setActiveFilter] = useState(null);
  const [sort, setSort] = useState("default");

  const filteredTechnologies = useMemo(() => {
    let list = technologies;

    if (activeFilter && !activeFilter.startsWith("All")) {
      if (activeFilter.startsWith("Frontend")) {
        list = technologies.filter((item) => item.category === "Frontend");
      } else if (activeFilter.startsWith("Backend")) {
        list = technologies.filter((item) => item.category === "Backend");
      } else if (activeFilter.startsWith("Database")) {
        list = technologies.filter((item) => item.category === "Database");
      } else if (activeFilter.startsWith("Tools")) {
        list = technologies.filter((item) => item.category === "Tools");
      }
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

  if (!domain) {
    return (
      <div className="px-6 py-16 lg:px-10">
        <h1 className="text-3xl font-bold text-neutral-900">
          Domain Not Found
        </h1>

        <p className="mt-2 text-neutral-500">
          The requested learning domain could not be found.
        </p>
      </div>
    );
  }

  const frontend = filteredTechnologies.filter(
    (item) => item.category === "Frontend"
  );

  const backend = filteredTechnologies.filter(
    (item) => item.category === "Backend"
  );

  const database = filteredTechnologies.filter(
    (item) => item.category === "Database"
  );

  const tools = filteredTechnologies.filter(
    (item) => item.category === "Tools"
  );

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

      {frontend.length > 0 && (
        <div className="mt-4">
          <TechnologySection
            title="Frontend Development"
            count={frontend.length}
            technologies={frontend}
          />
        </div>
      )}

      {backend.length > 0 && (
        <div className="mt-4">
          <TechnologySection
            title="Backend Development"
            count={backend.length}
            technologies={backend}
          />
        </div>
      )}

      {database.length > 0 && (
        <div className="mt-4">
          <TechnologySection
            title="Database & Storage"
            count={database.length}
            technologies={database}
          />
        </div>
      )}

      {tools.length > 0 && (
        <div className="mt-4">
          <TechnologySection
            title="Tools & Workflow"
            count={tools.length}
            technologies={tools}
          />
        </div>
      )}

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