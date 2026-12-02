import PracticeQuestion from "../models/PracticeQuestion.js";
import PracticeAttempt from "../models/PracticeAttempt.js";
import User from "../models/User.js";
import { seedPracticeQuestions } from "../seeds/seedAssessments.js";

let seedPromise = null;

async function ensureSeedPractice() {
  if (!seedPromise) {
    seedPromise = seedPracticeQuestions().catch((err) => {
      seedPromise = null;
      throw err;
    });
  }
  return seedPromise;
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const SKILL_SLUG_ALIASES = {
  "node-js": "nodejs",
  "next-js": "nextjs",
  "express-js": "expressjs",
  reactjs: "react",
  "react-js": "react",
  "git-github": "git",
  github: "git",
};

function getSkillSlugVariants(rawSlug) {
  const normalized = String(rawSlug || "").trim().toLowerCase();
  const canonical = SKILL_SLUG_ALIASES[normalized] || normalized;
  const variants = new Set([normalized, canonical]);
  for (const [alias, target] of Object.entries(SKILL_SLUG_ALIASES)) {
    if (target === canonical) variants.add(alias);
  }
  return Array.from(variants);
}

/**
 * GET /api/practice/counts
 * Public lightweight endpoint returning practice question count without exposing answers.
 */
export async function getPracticeCounts(req, res, next) {
  try {
    await ensureSeedPractice();

    const { skillSlug, difficulty } = req.query;
    const filter = {};
    if (typeof skillSlug === "string" && skillSlug.trim()) {
      filter.skillSlug = { $in: getSkillSlugVariants(skillSlug) };
    }
    if (typeof difficulty === "string" && difficulty.trim() && difficulty !== "All") {
      filter.difficulty = difficulty.trim();
    }

    const count = await PracticeQuestion.countDocuments(filter);

    return res.status(200).json({
      success: true,
      count,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/practice
 * Browse practice questions filtered by skill, topic, and difficulty.
 */
export async function getPracticeQuestions(req, res, next) {
  try {
    await ensureSeedPractice();

    const { skillSlug, topic, difficulty, search } = req.query;
    const filter = {};

    if (typeof skillSlug === "string" && skillSlug.trim()) {
      filter.skillSlug = { $in: getSkillSlugVariants(skillSlug) };
    }
    if (typeof topic === "string" && topic.trim() && topic !== "All") {
      filter.topic = topic.trim();
    }
    if (typeof difficulty === "string" && difficulty.trim() && difficulty !== "All") {
      filter.difficulty = difficulty.trim();
    }
    if (typeof search === "string" && search.trim()) {
      const safeSearch = escapeRegex(search.trim().slice(0, 128));
      filter.$or = [
        { title: { $regex: safeSearch, $options: "i" } },
        { description: { $regex: safeSearch, $options: "i" } },
        { topic: { $regex: safeSearch, $options: "i" } },
      ];
    }

    // Exclude accepted answers from public catalog
    const questions = await PracticeQuestion.find(filter)
      .select("-acceptedAnswers")
      .sort({ createdAt: -1 });

    // Fetch user attempts to annotate solved status
    const attempts = await PracticeAttempt.find({ firebaseUid: req.user.uid });
    const solvedMap = new Set(
      attempts.filter((a) => a.isCorrect).map((a) => a.questionId)
    );
    const attemptedMap = new Set(attempts.map((a) => a.questionId));

    const enriched = questions.map((q) => {
      const obj = q.toObject();
      obj.isSolved = solvedMap.has(q.questionId);
      obj.isAttempted = attemptedMap.has(q.questionId);
      return obj;
    });

    return res.status(200).json({
      success: true,
      questions: enriched,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/practice/:id
 * Get single practice question.
 */
export async function getPracticeQuestionById(req, res, next) {
  try {
    await ensureSeedPractice();

    const question = await PracticeQuestion.findOne({
      $or: [
        { questionId: req.params.id },
        { _id: req.params.id.match(/^[0-9a-fA-F]{24}$/) ? req.params.id : null },
      ],
    }).select("-acceptedAnswers");

    if (!question) {
      return res.status(404).json({ success: false, message: "Question not found." });
    }

    return res.status(200).json({ success: true, question });
  } catch (err) {
    return next(err);
  }
}

/**
 * POST /api/practice/:id/submit
 * Evaluate submitted answer.
 */
export async function submitPracticeAnswer(req, res, next) {
  try {
    await ensureSeedPractice();

    const { answer } = req.body || {};

    if (
      (typeof answer !== "string" && typeof answer !== "number") ||
      String(answer).trim() === ""
    ) {
      return res.status(400).json({ success: false, message: "Answer must be a non-empty string." });
    }
    if (String(answer).trim().length > 1000) {
      return res.status(400).json({ success: false, message: "Answer must be 1000 characters or fewer." });
    }

    const question = await PracticeQuestion.findOne({
      $or: [
        { questionId: req.params.id },
        { _id: req.params.id.match(/^[0-9a-fA-F]{24}$/) ? req.params.id : null },
      ],
    });

    if (!question) {
      return res.status(404).json({ success: false, message: "Question not found." });
    }

    const cleanInput = String(answer).trim().toLowerCase();
    const isCorrect = question.acceptedAnswers.some(
      (acc) => String(acc).trim().toLowerCase() === cleanInput
    );

    // Save attempt
    await PracticeAttempt.create({
      firebaseUid: req.user.uid,
      questionId: question.questionId,
      skillSlug: question.skillSlug,
      userAnswer: String(answer).trim(),
      isCorrect,
      explanation: question.explanation || "",
    });

    if (isCorrect) {
      // Record activity
      const user = await User.findOne({ firebaseUid: req.user.uid });
      if (user) {
        user.recentActivity = user.recentActivity || [];
        user.recentActivity.unshift({
          title: `Solved practice problem: ${question.title}`,
          type: "practice",
          time: "Just now",
          createdAt: new Date(),
        });
        if (user.recentActivity.length > 30) user.recentActivity.pop();
        await user.save();
      }
    }

    return res.status(200).json({
      success: true,
      isCorrect,
      explanation: question.explanation,
      acceptedAnswers: isCorrect ? question.acceptedAnswers : undefined,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/practice/my/history
 * Retrieve user's practice attempt history.
 */
export async function getPracticeHistory(req, res, next) {
  try {
    const history = await PracticeAttempt.find({ firebaseUid: req.user.uid })
      .sort({ createdAt: -1 })
      .limit(50);

    return res.status(200).json({ success: true, history });
  } catch (err) {
    return next(err);
  }
}
