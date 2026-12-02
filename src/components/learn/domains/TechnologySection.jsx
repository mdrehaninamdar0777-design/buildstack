import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Brain,
  Code2,
  Cpu,
  Database,
  Layers,
  Monitor,
  Server,
  Wrench,
} from "lucide-react";

import TechnologyCard from "./TechnologyCard";

const sectionIcons = {
  Frontend: Monitor,
  Backend: Server,
  Database: Database,
  Tools: Wrench,
  Languages: Code2,
  "Core CS": Cpu,
  Foundations: Layers,
  "AI & ML": Brain,
  Frameworks: Layers,
  Libraries: Layers,
  Visualization: BarChart3,
  "Data & Analytics": Database,
};

const sectionColors = {
  Frontend: "text-blue-600",
  Backend: "text-green-600",
  Database: "text-indigo-600",
  Tools: "text-amber-600",
  Languages: "text-emerald-600",
  "Core CS": "text-cyan-600",
  Foundations: "text-purple-600",
  "AI & ML": "text-purple-600",
  Frameworks: "text-orange-600",
  Libraries: "text-blue-600",
  Visualization: "text-rose-600",
  "Data & Analytics": "text-indigo-600",
};

export default function TechnologySection({
  title,
  sectionKey,
  technologies,
  count,
}) {
  const lookup = sectionKey || title;
  const Icon = sectionIcons[lookup] || Code2;
  const iconColor = sectionColors[lookup] || "text-neutral-700";

  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-4 lg:p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Icon className={`h-6 w-6 ${iconColor}`} />

          <h2 className="text-xl font-semibold text-neutral-900">
            {title}
          </h2>

          <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700">
            {count} Technologies
          </span>
        </div>

        <Link
          href="/learn/skills"
          className="hidden items-center gap-2 text-sm font-medium text-neutral-700 hover:text-neutral-900 sm:flex"
        >
          View All
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {technologies.map((technology) => (
          <TechnologyCard
            key={technology.id}
            technology={technology}
          />
        ))}
      </div>
    </section>
  );
}