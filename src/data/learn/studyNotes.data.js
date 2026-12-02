import { resolveSkillSlug } from "./skills.data.js";
import { webFrontendStudyNotes } from "./studyNotes/webFrontend.notes.js";
import { webBackendToolsStudyNotes } from "./studyNotes/webBackendTools.notes.js";
import { softwareDevStudyNotes } from "./studyNotes/softwareDev.notes.js";
import { aiDataScienceStudyNotes } from "./studyNotes/aiDataScience.notes.js";

/**
 * Centralized structured study notes catalog for BuildStack V1.
 * Contains 3 original foundational study topics per published skill (81 total).
 * Kept strictly separate from users' personal MongoDB notes (/notes).
 */
export const studyNotes = [
  ...webFrontendStudyNotes,
  ...webBackendToolsStudyNotes,
  ...softwareDevStudyNotes,
  ...aiDataScienceStudyNotes,
];

export function getStudyNotesBySkill(skillSlug) {
  const canonical = resolveSkillSlug(skillSlug);
  return studyNotes.filter(
    (topic) => resolveSkillSlug(topic.skillSlug) === canonical
  );
}

export function getStudyNoteCountBySkill(skillSlug) {
  return getStudyNotesBySkill(skillSlug).length;
}
