import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import mongoose from "mongoose";
import Quiz from "../models/Quiz.js";
import PracticeQuestion from "../models/PracticeQuestion.js";
import { SEED_QUIZZES } from "./quizzes.data.js";
import { SEED_PRACTICE } from "./practice.data.js";

/**
 * Idempotently upserts all 27 skill quizzes (135 MCQs) without modifying
 * QuizAttempt or User records.
 */
export async function seedQuizzes() {
  const ops = SEED_QUIZZES.map((quiz) => ({
    updateOne: {
      filter: { quizId: quiz.quizId },
      update: { $set: quiz },
      upsert: true,
    },
  }));
  const res = await Quiz.bulkWrite(ops, { ordered: false });
  return {
    total: SEED_QUIZZES.length,
    upserted: res.upsertedCount || 0,
    modified: res.modifiedCount || 0,
    matched: res.matchedCount || 0,
  };
}

/**
 * Idempotently upserts all 81 practice questions without modifying
 * PracticeAttempt or User records.
 */
export async function seedPracticeQuestions() {
  const ops = SEED_PRACTICE.map((item) => ({
    updateOne: {
      filter: { questionId: item.questionId },
      update: { $set: item },
      upsert: true,
    },
  }));
  const res = await PracticeQuestion.bulkWrite(ops, { ordered: false });
  return {
    total: SEED_PRACTICE.length,
    upserted: res.upsertedCount || 0,
    modified: res.modifiedCount || 0,
    matched: res.matchedCount || 0,
  };
}

// Allow direct CLI execution: `node server/src/seeds/seedAssessments.js`
const currentFile = fileURLToPath(import.meta.url);
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(currentFile)) {
  const serverDir = path.resolve(path.dirname(currentFile), "../..");
  dotenv.config({ path: path.join(serverDir, ".env") });

  const uri = process.env.MONGODB_URI || process.env.MONGO_URI;
  if (!uri) {
    console.error("[seedAssessments] MONGODB_URI is not configured in server/.env");
    process.exit(1);
  }

  await mongoose.connect(uri, { dbName: "buildstack" });
  const quizResult = await seedQuizzes();
  const practiceResult = await seedPracticeQuestions();
  console.log(
    `[seedAssessments] PASS — Quizzes: ${quizResult.total} (upserted=${quizResult.upserted}, modified=${quizResult.modified}, matched=${quizResult.matched}); Practice: ${practiceResult.total} (upserted=${practiceResult.upserted}, modified=${practiceResult.modified}, matched=${practiceResult.matched}).`
  );
  await mongoose.disconnect();
}
