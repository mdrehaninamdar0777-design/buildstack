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
const totalStages = publishedRoadmaps.reduce(
  (sum, r) => sum + (r.modulesCount || 0),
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

export const curriculumHighlights = [
  {
    id: 1,
    badge: "Guided Paths",
    title: `${publishedRoadmaps.length} Career Roadmaps`,
    subtitle: `${totalStages} learning stages • ${totalLessons} structured lessons`,
    description:
      "Follow prerequisite-ordered paths for Frontend, Backend, Full Stack, Software Development, AI / ML, and Data Science.",
  },
  {
    id: 2,
    badge: "Curated Library",
    title: `${totalResources} Learning Resources`,
    subtitle: `${totalStudyTopics} original study topics across ${publishedDomains.length} domains`,
    description:
      "Every skill pairs verified video tutorials and official documentation with structured study notes, examples, and common pitfalls.",
  },
  {
    id: 3,
    badge: "Active Recall",
    title: `${publishedSkills.length} Quizzes & ${publishedSkills.length * 3} Practice Challenges`,
    subtitle: `${publishedSkills.length * 5} multiple-choice questions • Server-scored`,
    description:
      "Check your understanding with skill-specific quizzes, hands-on practice questions, bookmarks, and personal study notes.",
  },
];
