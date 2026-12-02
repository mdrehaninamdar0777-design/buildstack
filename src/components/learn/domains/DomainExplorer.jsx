"use client";

import { useMemo, useState } from "react";
import { getPublishedDomains } from "@/data/learn/domains.data";
import DomainFilters from "./DomainFilters";
import DomainGrid from "./DomainGrid";

export default function DomainExplorer({ domains }) {
  const catalogDomains = useMemo(() => domains || getPublishedDomains(), [domains]);
  const [activeTab, setActiveTab] = useState("all");
  const [viewMode, setViewMode] = useState("grid");

  const filteredDomains = useMemo(() => {
    switch (activeTab) {
      case "beginner":
        return catalogDomains.filter(
          (d) => d.difficulty === "Beginner to Advanced"
        );

      case "advanced":
        return catalogDomains.filter(
          (d) => d.difficulty === "Intermediate to Advanced"
        );

      case "most-tech":
        return [...catalogDomains].sort(
          (a, b) =>
            (b.technologies || 0) - (a.technologies || 0) ||
            (b.roadmaps || 0) - (a.roadmaps || 0)
        );

      case "all":
      default:
        return catalogDomains;
    }
  }, [catalogDomains, activeTab]);

  return (
    <div>
      <DomainFilters
        mode="domains"
        activeTab={activeTab}
        onTabChange={setActiveTab}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      <div className="mt-6">
        <DomainGrid
          domains={filteredDomains}
          viewMode={viewMode}
          onResetFilters={() => setActiveTab("all")}
        />
      </div>
    </div>
  );
}
