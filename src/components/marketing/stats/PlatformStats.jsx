import { Map, Code, FileText, Layers, BookOpen } from "lucide-react";
import { getPublishedDomains } from "@/data/learn/domains.data";
import { getPublishedRoadmaps } from "@/data/learn/roadmaps.data";
import { getPublishedSkills } from "@/data/learn/skills.data";
import { getResourcesBySkill } from "@/data/learn/resources.data";

const publishedDomains = getPublishedDomains();
const publishedRoadmaps = getPublishedRoadmaps();
const publishedSkills = getPublishedSkills();
const totalLessons = publishedRoadmaps.reduce(
  (sum, r) => sum + (r.lessonsCount || 0),
  0
);
const totalResources = publishedSkills.reduce(
  (sum, s) => sum + getResourcesBySkill(s.slug).length,
  0
);

const stats = [
  {
    icon: Layers,
    value: `${publishedDomains.length}`,
    label: "Core Domains",
  },
  {
    icon: Map,
    value: `${publishedRoadmaps.length}`,
    label: "Learning Paths",
  },
  {
    icon: Code,
    value: `${publishedSkills.length}`,
    label: "Skills",
  },
  {
    icon: BookOpen,
    value: `${totalLessons}`,
    label: "Guided Lessons",
  },
  {
    icon: FileText,
    value: `${totalResources}`,
    label: "Curated Resources",
  },
];

export default function PlatformStats() {
  return (
    <section className="w-full border-y border-neutral-100 bg-white py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5 md:gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex flex-col items-center justify-center text-center sm:flex-row sm:gap-4 sm:text-left"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-800">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="mt-2 sm:mt-0">
                  <p className="text-2xl font-bold tracking-tight text-neutral-900">
                    {stat.value}
                  </p>
                  <p className="text-xs font-medium text-neutral-500">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
