import { webFrontendPractice } from "./practice/webFrontend.practice.js";
import { webBackendToolsPractice } from "./practice/webBackendTools.practice.js";
import { softwareDevPractice } from "./practice/softwareDev.practice.js";
import { aiDataSciencePractice } from "./practice/aiDataScience.practice.js";

/**
 * 81 practice questions (3 per published skill: 1 Easy, 1 Medium, 1 Hard).
 */
export const SEED_PRACTICE = [
  ...webFrontendPractice,
  ...webBackendToolsPractice,
  ...softwareDevPractice,
  ...aiDataSciencePractice,
];
