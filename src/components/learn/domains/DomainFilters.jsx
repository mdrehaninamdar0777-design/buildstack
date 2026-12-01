"use client";

import { useState } from "react";
import {
  ArrowDownUp,
  ChevronDown,
  LayoutGrid,
  Sparkles,
  Layers,
  GraduationCap,
  List,
} from "lucide-react";

const DOMAIN_LIST_FILTERS = [
  { id: "all", label: "All Domains", icon: LayoutGrid },
  { id: "beginner", label: "Beginner Friendly", icon: GraduationCap },
  { id: "advanced", label: "Advanced", icon: Sparkles },
  { id: "most-tech", label: "Most Technologies", icon: Layers },
];

const DETAIL_CATEGORIES = ["All", "Frontend", "Backend", "Database", "Tools"];

export default function DomainFilters({
  mode = "domains", // "domains" for /learn/domains list, "detail" for /learn/domains/[domain]
  activeTab: controlledTab,
  onTabChange,
  viewMode: controlledViewMode,
  onViewModeChange,
  activeFilter,
  onFilterChange,
  technologies = [],
  sort = "default",
  onSortChange,
}) {
  const [internalTab, setInternalTab] = useState("all");
  const [internalViewMode, setInternalViewMode] = useState("grid");

  const activeTab = controlledTab ?? internalTab;
  const viewMode = controlledViewMode ?? internalViewMode;

  const handleTabClick = (tabId) => {
    setInternalTab(tabId);
    onTabChange?.(tabId);
  };

  const handleViewChange = (nextMode) => {
    setInternalViewMode(nextMode);
    onViewModeChange?.(nextMode);
  };

  if (mode === "detail") {
    const counts = {
      All: technologies.length,
      Frontend: technologies.filter((t) => t.category === "Frontend").length,
      Backend: technologies.filter((t) => t.category === "Backend").length,
      Database: technologies.filter((t) => t.category === "Database").length,
      Tools: technologies.filter((t) => t.category === "Tools").length,
    };

    return (
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {DETAIL_CATEGORIES.map((category, index) => {
            const label = `${category} (${counts[category] ?? 0})`;
            const active =
              activeFilter === category || (index === 0 && !activeFilter);
            return (
              <button
                key={category}
                type="button"
                onClick={() => onFilterChange?.(category)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition ${
                  active
                    ? "bg-black text-white shadow-xs"
                    : "border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="relative self-start lg:self-auto">
          <ArrowDownUp className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-500" />
          <select
            value={sort}
            onChange={(e) => onSortChange?.(e.target.value)}
            aria-label="Sort technologies"
            className="h-10 appearance-none rounded-xl border border-neutral-200 bg-white pl-9 pr-9 text-xs sm:text-sm font-semibold text-neutral-800 outline-none transition hover:bg-neutral-50 focus:border-neutral-400"
          >
            <option value="default">Default Order</option>
            <option value="name">Name (A–Z)</option>
            <option value="difficulty">Difficulty</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      {/* Category Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {DOMAIN_LIST_FILTERS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleTabClick(item.id)}
              aria-pressed={active}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition ${
                active
                  ? "bg-black text-white shadow-xs"
                  : "border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Grid / List View Toggle */}
      <div className="flex self-start items-center rounded-xl border border-neutral-200 bg-white p-1 sm:self-auto">
        <button
          type="button"
          onClick={() => handleViewChange("grid")}
          aria-pressed={viewMode === "grid"}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
            viewMode === "grid"
              ? "bg-neutral-100 text-neutral-900"
              : "text-neutral-500 hover:text-neutral-900"
          }`}
        >
          <LayoutGrid className="h-3.5 w-3.5" />
          <span>Grid</span>
        </button>

        <button
          type="button"
          onClick={() => handleViewChange("list")}
          aria-pressed={viewMode === "list"}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
            viewMode === "list"
              ? "bg-neutral-100 text-neutral-900"
              : "text-neutral-500 hover:text-neutral-900"
          }`}
        >
          <List className="h-3.5 w-3.5" />
          <span>List</span>
        </button>
      </div>
    </div>
  );
}
