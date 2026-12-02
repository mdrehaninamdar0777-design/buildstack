import assert from "node:assert/strict";
import {
  CONTENT_STATUS,
  skills,
  getPublishedSkills,
  getSkillsByDomain,
  resolveSkillSlug,
} from "../src/data/learn/skills.data.js";
import {
  domains,
  getPublishedDomains,
  getDomainTechnologies,
} from "../src/data/learn/domains.data.js";
import {
  roadmaps,
  getPublishedRoadmaps,
} from "../src/data/learn/roadmaps.data.js";
import {
  getCurriculumForRoadmap,
  getRoadmapMetrics,
} from "../src/data/learn/roadmapCurricula.data.js";
import {
  curatedResources,
  getResourcesBySkill,
} from "../src/data/learn/resources.data.js";
import {
  studyNotes,
  getStudyNotesBySkill,
} from "../src/data/learn/studyNotes.data.js";
import { SEED_QUIZZES } from "../server/src/seeds/quizzes.data.js";
import { SEED_PRACTICE } from "../server/src/seeds/practice.data.js";
import { getUnifiedSearchIndex } from "../src/data/learn/searchCatalog.js";

const KEBAB_SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function checkUnique(items, field, label) {
  const seen = new Set();
  for (const item of items) {
    const val = item[field];
    assert.ok(val, `${label} missing "${field}"`);
    assert.ok(!seen.has(val), `Duplicate ${label} ${field}: "${val}"`);
    seen.add(val);
    if (field === "slug") {
      assert.match(val, KEBAB_SLUG_RE, `Invalid ${label} slug format: "${val}"`);
    }
  }
}

// 1. Uniqueness & slug format checks across ALL records (published + draft)
checkUnique(domains, "id", "domain");
checkUnique(domains, "slug", "domain");
checkUnique(skills, "id", "skill");
checkUnique(skills, "slug", "skill");
checkUnique(roadmaps, "id", "roadmap");
checkUnique(roadmaps, "slug", "roadmap");
checkUnique(curatedResources, "id", "curatedResource");

// 2. Exact Milestone 2 published catalog counts
const publishedDomains = getPublishedDomains();
const publishedSkills = getPublishedSkills();
const publishedRoadmaps = getPublishedRoadmaps();

assert.equal(publishedDomains.length, 4, `Expected 4 published domains, got ${publishedDomains.length}`);
assert.equal(publishedSkills.length, 27, `Expected 27 published unique skills, got ${publishedSkills.length}`);
assert.equal(publishedRoadmaps.length, 6, `Expected 6 published roadmaps, got ${publishedRoadmaps.length}`);

// 3. Domain-skill associations & dynamic counts
const expectedDomainCounts = {
  "web-development": 12,
  "software-development": 8,
  "artificial-intelligence": 6,
  "data-science": 7,
};

let totalAssociations = 0;
const publishedDomainSlugs = new Set(publishedDomains.map((d) => d.slug));
const publishedSkillSlugs = new Set(publishedSkills.map((s) => s.slug));

for (const domain of publishedDomains) {
  const domainSkills = getSkillsByDomain(domain.slug);
  const techCards = getDomainTechnologies(domain.slug);
  assert.equal(
    domain.technologies,
    domainSkills.length,
    `Domain ${domain.slug} dynamic technologies count mismatch`
  );
  assert.equal(
    techCards.length,
    domainSkills.length,
    `Domain ${domain.slug} technology cards mismatch`
  );
  assert.equal(
    domainSkills.length,
    expectedDomainCounts[domain.slug],
    `Expected ${expectedDomainCounts[domain.slug]} skills in ${domain.slug}, got ${domainSkills.length}`
  );
  totalAssociations += domainSkills.length;

  for (const tech of techCards) {
    assert.ok(
      publishedSkillSlugs.has(tech.slug),
      `Domain ${domain.slug} references non-published skill "${tech.slug}"`
    );
  }
}

assert.equal(totalAssociations, 33, `Expected 33 domain-skill associations, got ${totalAssociations}`);

// 4. Every published skill belongs to at least one published domain
for (const skill of publishedSkills) {
  assert.ok(
    Array.isArray(skill.domains) && skill.domains.length > 0,
    `Published skill "${skill.slug}" has no domains`
  );
  for (const dSlug of skill.domains) {
    assert.ok(
      publishedDomainSlugs.has(dSlug),
      `Published skill "${skill.slug}" references unknown/draft domain "${dSlug}"`
    );
  }
}

// 5. Every published roadmap has valid dedicated curriculum, unique module/lesson IDs & published skills
const publishedDomainTitles = new Set(publishedDomains.map((d) => d.title));
const allStageIds = new Set();
const allLessonIds = new Set();
let totalModules = 0;
let totalLessons = 0;

for (const roadmap of publishedRoadmaps) {
  assert.ok(
    publishedDomainTitles.has(roadmap.category),
    `Published roadmap "${roadmap.slug}" has category "${roadmap.category}" not in published domains`
  );

  const stages = getCurriculumForRoadmap(roadmap.slug);
  const metrics = getRoadmapMetrics(roadmap.slug);
  assert.ok(
    stages.length >= 4 && stages.length <= 6,
    `Roadmap "${roadmap.slug}" must have 4–6 stages, got ${stages.length}`
  );
  assert.equal(
    roadmap.modulesCount,
    metrics.modulesCount,
    `Roadmap "${roadmap.slug}" modulesCount mismatch`
  );
  assert.equal(
    roadmap.lessonsCount,
    metrics.lessonsCount,
    `Roadmap "${roadmap.slug}" lessonsCount mismatch`
  );
  assert.equal(
    roadmap.skills,
    roadmap.skillSlugs.length,
    `Roadmap "${roadmap.slug}" skills count mismatch`
  );

  for (const stage of stages) {
    assert.ok(stage.id, `Stage in "${roadmap.slug}" missing id`);
    assert.ok(!allStageIds.has(stage.id), `Duplicate stage id: "${stage.id}"`);
    allStageIds.add(stage.id);
    assert.ok(stage.title && stage.description, `Stage "${stage.id}" missing title/description`);
    assert.ok(
      publishedSkillSlugs.has(stage.primarySkillSlug),
      `Stage "${stage.id}" references invalid/draft primarySkillSlug "${stage.primarySkillSlug}"`
    );
    assert.ok(
      Array.isArray(stage.lessons) && stage.lessons.length > 0,
      `Stage "${stage.id}" has no lessons`
    );

    totalModules += 1;

    for (const lesson of stage.lessons) {
      assert.ok(lesson.id, `Lesson in stage "${stage.id}" missing id`);
      assert.ok(!allLessonIds.has(lesson.id), `Duplicate lesson id: "${lesson.id}"`);
      allLessonIds.add(lesson.id);
      assert.ok(lesson.title && lesson.description, `Lesson "${lesson.id}" missing title/description`);
      assert.ok(
        Array.isArray(lesson.objectives) && lesson.objectives.length > 0,
        `Lesson "${lesson.id}" missing learning objectives`
      );
      assert.ok(
        Number(lesson.durationMinutes) > 0 && lesson.duration,
        `Lesson "${lesson.id}" missing positive durationMinutes`
      );
      assert.ok(
        publishedSkillSlugs.has(lesson.skillSlug),
        `Lesson "${lesson.id}" references invalid/draft skillSlug "${lesson.skillSlug}"`
      );
      totalLessons += 1;
    }
  }

  for (const sSlug of roadmap.skillSlugs) {
    assert.ok(
      publishedSkillSlugs.has(sSlug),
      `Roadmap "${roadmap.slug}" references missing/draft skill "${sSlug}"`
    );
  }
}

// 6. Curated resources resolve to valid published skills, have valid URLs, no duplicates, and 2 videos + 2 docs per skill
let videoCount = 0;
let docCount = 0;
const urlsBySkill = new Map();

for (const res of curatedResources) {
  const canonical = resolveSkillSlug(res.skillSlug);
  assert.ok(
    publishedSkillSlugs.has(canonical),
    `Resource "${res.id}" references invalid/draft skillSlug "${res.skillSlug}"`
  );
  assert.ok(
    res.type === "video" || res.type === "documentation",
    `Resource "${res.id}" has unsupported type "${res.type}"`
  );
  assert.ok(
    res.title && res.source && res.difficulty && res.description,
    `Resource "${res.id}" missing required metadata`
  );
  let parsedUrl;
  try {
    parsedUrl = new URL(res.url);
  } catch {
    assert.fail(`Resource "${res.id}" has invalid URL: "${res.url}"`);
  }
  assert.equal(
    parsedUrl.protocol,
    "https:",
    `Resource "${res.id}" URL must use https: "${res.url}"`
  );

  if (!urlsBySkill.has(canonical)) urlsBySkill.set(canonical, new Set());
  const seenUrls = urlsBySkill.get(canonical);
  assert.ok(
    !seenUrls.has(res.url),
    `Duplicate resource URL "${res.url}" in skill "${canonical}"`
  );
  seenUrls.add(res.url);

  if (res.type === "video") videoCount += 1;
  if (res.type === "documentation") docCount += 1;
}

for (const skill of publishedSkills) {
  const videos = getResourcesBySkill(skill.slug, "video");
  const docs = getResourcesBySkill(skill.slug, "documentation");
  assert.equal(
    videos.length,
    2,
    `Skill "${skill.slug}" expected 2 videos, got ${videos.length}`
  );
  assert.equal(
    docs.length,
    2,
    `Skill "${skill.slug}" expected 2 documentation resources, got ${docs.length}`
  );
}

assert.equal(videoCount, 54, `Expected 54 video resources, got ${videoCount}`);
assert.equal(docCount, 54, `Expected 54 documentation resources, got ${docCount}`);

// 7. Structured study notes: 3 per published skill (81 total), unique IDs, required sections
checkUnique(studyNotes, "id", "studyNote");
assert.equal(studyNotes.length, 81, `Expected 81 study notes, got ${studyNotes.length}`);

for (const topic of studyNotes) {
  const canonical = resolveSkillSlug(topic.skillSlug);
  assert.ok(
    publishedSkillSlugs.has(canonical),
    `Study note "${topic.id}" references invalid/draft skillSlug "${topic.skillSlug}"`
  );
  assert.ok(topic.title && topic.explanation, `Study note "${topic.id}" missing title/explanation`);
  assert.ok(
    Array.isArray(topic.keyConcepts) && topic.keyConcepts.length > 0,
    `Study note "${topic.id}" missing keyConcepts`
  );
  assert.ok(
    topic.syntaxOrFormulas?.code,
    `Study note "${topic.id}" missing syntaxOrFormulas.code`
  );
  assert.ok(
    topic.example?.title && topic.example?.code && topic.example?.explanation,
    `Study note "${topic.id}" missing complete practical example`
  );
  assert.ok(
    Array.isArray(topic.commonMistakes) && topic.commonMistakes.length > 0,
    `Study note "${topic.id}" missing commonMistakes`
  );
  assert.ok(
    Array.isArray(topic.keyTakeaways) && topic.keyTakeaways.length > 0,
    `Study note "${topic.id}" missing keyTakeaways`
  );
}

for (const skill of publishedSkills) {
  const skillNotes = getStudyNotesBySkill(skill.slug);
  assert.equal(
    skillNotes.length,
    3,
    `Skill "${skill.slug}" expected 3 study topics, got ${skillNotes.length}`
  );
}

// 8. Quizzes: 27 skill quizzes, 135 MCQs (2 Easy, 2 Medium, 1 Hard per skill)
checkUnique(SEED_QUIZZES, "quizId", "quiz");
assert.equal(SEED_QUIZZES.length, 27, `Expected 27 quizzes, got ${SEED_QUIZZES.length}`);

const quizBySkill = new Map();
let totalQuizQuestions = 0;

for (const quiz of SEED_QUIZZES) {
  const canonical = resolveSkillSlug(quiz.skillSlug);
  assert.ok(
    publishedSkillSlugs.has(canonical),
    `Quiz "${quiz.quizId}" references invalid/draft skillSlug "${quiz.skillSlug}"`
  );
  assert.ok(!quizBySkill.has(canonical), `Duplicate quiz for skill "${canonical}"`);
  quizBySkill.set(canonical, quiz);
  assert.equal(
    quiz.questions.length,
    5,
    `Quiz "${quiz.quizId}" expected 5 questions, got ${quiz.questions.length}`
  );

  checkUnique(quiz.questions, "id", `quiz:${quiz.quizId}:question`);

  const diffCounts = { Easy: 0, Medium: 0, Hard: 0 };
  for (const q of quiz.questions) {
    assert.ok(q.question && q.explanation, `Quiz "${quiz.quizId}:${q.id}" missing text/explanation`);
    assert.ok(
      Array.isArray(q.options) && q.options.length === 4 && q.options.every((o) => String(o).trim().length > 0),
      `Quiz "${quiz.quizId}:${q.id}" must have 4 non-empty options`
    );
    assert.ok(
      Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex < 4,
      `Quiz "${quiz.quizId}:${q.id}" invalid correctIndex ${q.correctIndex}`
    );
    assert.ok(q.difficulty in diffCounts, `Quiz "${quiz.quizId}:${q.id}" invalid difficulty "${q.difficulty}"`);
    diffCounts[q.difficulty] += 1;
    totalQuizQuestions += 1;
  }

  assert.deepEqual(
    diffCounts,
    { Easy: 2, Medium: 2, Hard: 1 },
    `Quiz "${quiz.quizId}" difficulty distribution mismatch: ${JSON.stringify(diffCounts)}`
  );
}
assert.equal(totalQuizQuestions, 135, `Expected 135 MCQs, got ${totalQuizQuestions}`);

// 9. Practice Questions: 81 total (1 Easy, 1 Medium, 1 Hard per published skill)
checkUnique(SEED_PRACTICE, "questionId", "practiceQuestion");
assert.equal(SEED_PRACTICE.length, 81, `Expected 81 practice questions, got ${SEED_PRACTICE.length}`);

const practiceBySkill = new Map();
for (const pq of SEED_PRACTICE) {
  const canonical = resolveSkillSlug(pq.skillSlug);
  assert.ok(
    publishedSkillSlugs.has(canonical),
    `Practice "${pq.questionId}" references invalid/draft skillSlug "${pq.skillSlug}"`
  );
  assert.ok(
    pq.title && pq.description && pq.explanation,
    `Practice "${pq.questionId}" missing title/description/explanation`
  );
  assert.ok(
    Array.isArray(pq.acceptedAnswers) && pq.acceptedAnswers.length > 0,
    `Practice "${pq.questionId}" missing acceptedAnswers`
  );
  assert.ok(
    Array.isArray(pq.hints) && pq.hints.length > 0,
    `Practice "${pq.questionId}" missing hints`
  );
  if (pq.format === "mcq") {
    assert.ok(
      Array.isArray(pq.options) && pq.options.length >= 2,
      `Practice "${pq.questionId}" mcq missing options`
    );
    const optSet = new Set(pq.options.map((o) => String(o).trim().toLowerCase()));
    assert.ok(
      pq.acceptedAnswers.some((a) => optSet.has(String(a).trim().toLowerCase())),
      `Practice "${pq.questionId}" acceptedAnswers must match an option`
    );
  }
  if (!practiceBySkill.has(canonical)) practiceBySkill.set(canonical, []);
  practiceBySkill.get(canonical).push(pq);
}

for (const skill of publishedSkills) {
  const list = practiceBySkill.get(skill.slug) || [];
  assert.equal(list.length, 3, `Skill "${skill.slug}" expected 3 practice questions, got ${list.length}`);
  const diffs = { Easy: 0, Medium: 0, Hard: 0 };
  for (const item of list) {
    assert.ok(item.difficulty in diffs, `Practice "${item.questionId}" invalid difficulty`);
    diffs[item.difficulty] += 1;
  }
  assert.deepEqual(
    diffs,
    { Easy: 1, Medium: 1, Hard: 1 },
    `Skill "${skill.slug}" practice difficulty distribution mismatch: ${JSON.stringify(diffs)}`
  );
}

// 10. Search catalog only exposes published items & unique IDs
const searchItems = getUnifiedSearchIndex();
checkUnique(searchItems, "id", "searchItem");
assert.equal(
  searchItems.length,
  publishedDomains.length + publishedSkills.length + publishedRoadmaps.length,
  `Search catalog count mismatch: expected 37, got ${searchItems.length}`
);

console.log(
  `[check:content] PASS — ${publishedDomains.length} published domains (${domains.filter((d) => d.status === CONTENT_STATUS.DRAFT).length} draft), ${totalAssociations} domain-skill associations, ${publishedSkills.length} unique published skills (${skills.filter((s) => s.status === CONTENT_STATUS.DRAFT).length} draft), ${publishedRoadmaps.length} published roadmaps (${totalModules} stages, ${totalLessons} lessons; ${roadmaps.filter((r) => r.status === CONTENT_STATUS.DRAFT).length} draft), ${curatedResources.length} resources (${videoCount} videos, ${docCount} docs), ${studyNotes.length} study topics, ${SEED_QUIZZES.length} quizzes (${totalQuizQuestions} MCQs), ${SEED_PRACTICE.length} practice questions, ${searchItems.length} search items.`
);
