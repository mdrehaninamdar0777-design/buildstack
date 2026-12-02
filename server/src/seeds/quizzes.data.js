import { webFrontendQuizzes } from "./quizzes/webFrontend.quizzes.js";
import { webBackendToolsQuizzes } from "./quizzes/webBackendTools.quizzes.js";
import { softwareDevQuizzes } from "./quizzes/softwareDev.quizzes.js";
import { aiDataScienceQuizzes } from "./quizzes/aiDataScience.quizzes.js";

/**
 * 27 skill quizzes (5 MCQs each: 2 Easy, 2 Medium, 1 Hard = 135 total MCQs).
 */
export const SEED_QUIZZES = [
  ...webFrontendQuizzes,
  ...webBackendToolsQuizzes,
  ...softwareDevQuizzes,
  ...aiDataScienceQuizzes,
];
