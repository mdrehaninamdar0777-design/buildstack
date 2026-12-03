import { getPublishedDomains } from "@/data/learn/domains.data";
import { getPublishedRoadmaps } from "@/data/learn/roadmaps.data";
import { getPublishedSkills } from "@/data/learn/skills.data";
import { getResourcesBySkill } from "@/data/learn/resources.data";
import { getStudyNotesBySkill } from "@/data/learn/studyNotes.data";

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
const totalStudyTopics = publishedSkills.reduce(
  (sum, s) => sum + getStudyNotesBySkill(s.slug).length,
  0
);

export const heroContent = {
  badge: `${publishedDomains.length} Domains • ${publishedRoadmaps.length} Roadmaps • ${publishedSkills.length} Core Skills`,
  title: "Learn Development the Right Way.",
  description:
    "Structured roadmaps, curated resources, study notes, quizzes, and progress tracking to help you go from beginner to job-ready developer.",
};

export const heroButtons = {
  primary: {
    label: "Start Learning for Free",
    href: "/signup",
  },
  secondary: {
    label: "Explore Roadmaps",
    href: "/learn/roadmaps",
  },
};

export const heroHighlights = {
  title: `${totalLessons} guided lessons & ${totalResources} curated resources`,
  subtitle: `${totalStudyTopics} study topics, ${publishedSkills.length} skill quizzes, and ${publishedSkills.length * 3} practice challenges.`,
};
