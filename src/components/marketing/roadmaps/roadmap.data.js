import { getPublishedRoadmaps } from "@/data/learn/roadmaps.data";

export const roadmapData = getPublishedRoadmaps()
  .slice(0, 4)
  .map((item, index) => ({
    id: index + 1,
    title: item.title,
    subtitle: "Roadmap",
    slug: item.slug,
    description: item.description,
    progress: 0,
    modules: item.modulesCount || 0,
    skills: item.skills,
    duration: item.duration,
    level: item.level,
    techIcons: item.technologies || [],
  }));
