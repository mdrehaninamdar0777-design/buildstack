import { getPublishedRoadmaps } from "@/data/learn/roadmaps.data";
import { getSkillBySlug } from "@/data/learn/skills.data";

export const starterRoadmaps = getPublishedRoadmaps().slice(0, 3);

export const starterSkills = ["html", "css", "javascript", "python"]
  .map((slug) => getSkillBySlug(slug))
  .filter(Boolean);

export const quickActions = [
  {
    title: "Browse Roadmaps",
    description: "Explore learning paths",
    icon: "Roadmaps",
    href: "/learn/roadmaps",
  },
  {
    title: "Explore Skills",
    description: "Discover new technologies",
    icon: "Skills",
    href: "/learn/skills",
  },
  {
    title: "Open Notes",
    description: "View and organize notes",
    icon: "Notes",
    href: "/notes",
  },
  {
    title: "Take Quiz",
    description: "Test your knowledge",
    icon: "Quiz",
    href: "/learn",
  },
];

export const homeData = {
  quickActions,
};
