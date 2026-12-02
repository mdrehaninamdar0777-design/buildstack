import { getPublishedRoadmaps } from "./roadmaps.data.js";
import { getPublishedSkills } from "./skills.data.js";
import { getPublishedDomains } from "./domains.data.js";

/**
 * Returns a unified, normalized array of search items covering all
 * published roadmaps, skills, and domains in BuildStack.
 */
export function getUnifiedSearchIndex() {
  const publishedDomains = getPublishedDomains();
  const domainTitleBySlug = new Map(
    publishedDomains.map((d) => [d.slug, d.title])
  );

  const roadmapItems = getPublishedRoadmaps().map((r) => ({
    id: `roadmap-${r.slug || r.id}`,
    slug: r.slug || r.id,
    type: "Roadmaps",
    title: r.title,
    description: r.description || `Comprehensive roadmap for ${r.title}.`,
    level: r.level || "Beginner to Advanced",
    duration: r.duration || `${r.skills || 0} skills`,
    category: r.category || "Web Development",
    technologies: r.technologies || [],
    href: `/learn/roadmaps/${r.slug || r.id}`,
  }));

  const skillItems = getPublishedSkills().map((s) => {
    const domainTitles = (s.domains || [])
      .map((slug) => domainTitleBySlug.get(slug))
      .filter(Boolean);

    return {
      id: `skill-${s.slug || s.id}`,
      slug: s.slug || s.id,
      type: "Skills",
      title: s.name,
      description: s.description || `Master ${s.name} fundamentals and applications.`,
      level: s.level || "Beginner",
      duration: s.duration || `${s.lessons || 0} Lessons`,
      category: domainTitles.join(", ") || s.category || "Development",
      technologies: [s.name, ...domainTitles],
      href: `/learn/skills/${s.slug || s.id}`,
    };
  });

  const domainItems = publishedDomains.map((d) => ({
    id: `domain-${d.slug || d.id}`,
    slug: d.slug || d.id,
    type: "Domains",
    title: d.title,
    description: d.description || `Explore ${d.title} roadmaps and technologies.`,
    level: d.difficulty || "Beginner to Advanced",
    duration: d.duration || `${d.technologies || 0} Technologies`,
    category: d.title,
    technologies: [],
    href: `/learn/domains/${d.slug || d.id}`,
  }));

  return [...roadmapItems, ...skillItems, ...domainItems];
}

export default getUnifiedSearchIndex;
