import Quiz from "../models/Quiz.js";
import QuizAttempt from "../models/QuizAttempt.js";
import User from "../models/User.js";
import { sendNotification } from "../utils/createNotification.js";
import { seedQuizzes } from "../seeds/seedAssessments.js";

let seedPromise = null;

/**
 * Ensure seed quizzes are synced in MongoDB once per server process.
 */
async function ensureSeedQuizzes() {
  if (!seedPromise) {
    seedPromise = seedQuizzes().catch((err) => {
      seedPromise = null;
      throw err;
    });
  }
  return seedPromise;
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
 * GET /api/quizzes/counts
 * Public lightweight endpoint returning quiz and MCQ counts without exposing questions or answers.
 */
export async function getQuizCounts(req, res, next) {
  try {
    await ensureSeedQuizzes();

    const { skillSlug, roadmapSlug } = req.query;
    const filter = {};
    if (typeof skillSlug === "string" && skillSlug.trim()) {
      filter.skillSlug = { $in: getSkillSlugVariants(skillSlug) };
    }
    if (typeof roadmapSlug === "string" && roadmapSlug.trim()) {
      filter.roadmapSlug = roadmapSlug.trim();
    }

    const quizzes = await Quiz.find(filter).select("questions.id");
    const questionCount = quizzes.reduce(
      (sum, q) => sum + (Array.isArray(q.questions) ? q.questions.length : 0),
      0
    );

    return res.status(200).json({
      success: true,
      quizCount: quizzes.length,
      questionCount,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/quizzes
 * Retrieve quizzes, optionally filtered by skillSlug or roadmapSlug.
 */
export async function getQuizzes(req, res, next) {
  try {
    await ensureSeedQuizzes();

    const { skillSlug, roadmapSlug } = req.query;
    const filter = {};
    if (typeof skillSlug === "string" && skillSlug.trim()) {
      filter.skillSlug = { $in: getSkillSlugVariants(skillSlug) };
    }
    if (typeof roadmapSlug === "string" && roadmapSlug.trim()) {
      filter.roadmapSlug = roadmapSlug.trim();
    }

    const quizzes = await Quiz.find(filter).select("-questions.correctIndex");

    return res.status(200).json({
      success: true,
      quizzes,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/quizzes/:id
 * Retrieve a single quiz without exposing correct answers.
 */
export async function getQuizById(req, res, next) {
  try {
    await ensureSeedQuizzes();

    const quiz = await Quiz.findOne({
      $or: [{ quizId: req.params.id }, { _id: req.params.id.match(/^[0-9a-fA-F]{24}$/) ? req.params.id : null }],
    }).select("-questions.correctIndex");

    if (!quiz) {
      return res.status(404).json({ success: false, message: "Quiz not found." });
    }

    return res.status(200).json({ success: true, quiz });
  } catch (err) {
    return next(err);
  }
}

/**
 * POST /api/quizzes/:id/submit
 * Server-side evaluation of submitted quiz answers.
 * Calculates score, records attempt, triggers notifications & achievements.
 */
export async function submitQuiz(req, res, next) {
  try {
    await ensureSeedQuizzes();

    const { answers } = req.body || {}; // array of { questionId, selectedIndex }

    if (!Array.isArray(answers) || answers.length > 200) {
      return res.status(400).json({ success: false, message: "Answers array is required." });
    }

    const quiz = await Quiz.findOne({
      $or: [{ quizId: req.params.id }, { _id: req.params.id.match(/^[0-9a-fA-F]{24}$/) ? req.params.id : null }],
    });

    if (!quiz) {
      return res.status(404).json({ success: false, message: "Quiz not found." });
    }

    let score = 0;
    const total = quiz.questions.length;
    const answerBreakdown = [];

    for (const q of quiz.questions) {
      const userSubmission = answers.find(
        (a) => a && typeof a === "object" && a.questionId === q.id
      );
      const rawIdx = userSubmission?.selectedIndex;
      const selectedIndex =
        typeof rawIdx === "number" &&
          Number.isInteger(rawIdx) &&
          rawIdx >= 0 &&
          rawIdx < q.options.length
          ? rawIdx
          : -1;
      const isCorrect = selectedIndex === q.correctIndex;

      if (isCorrect) score += 1;

      answerBreakdown.push({
        questionId: q.id,
        question: q.question,
        options: q.options,
        selectedIndex,
        correctIndex: q.correctIndex,
        isCorrect,
        explanation: q.explanation || "",
      });
    }

    const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

    // Record the attempt
    const attempt = await QuizAttempt.create({
      firebaseUid: req.user.uid,
      quizId: quiz.quizId,
      quizTitle: quiz.title,
      skillSlug: quiz.skillSlug,
      score,
      total,
      percentage,
      answers: answerBreakdown.map((a) => ({
        questionId: a.questionId,
        selectedIndex: a.selectedIndex,
        correctIndex: a.correctIndex,
        isCorrect: a.isCorrect,
      })),
    });

    // Update user learning activity
    const user = await User.findOne({ firebaseUid: req.user.uid });
    if (user) {
      user.recentActivity = user.recentActivity || [];
      user.recentActivity.unshift({
        title: `Completed ${quiz.title} (${percentage}%)`,
        type: "quiz",
        time: "Just now",
        createdAt: new Date(),
      });
      if (user.recentActivity.length > 30) user.recentActivity.pop();

      // Award quiz ace achievement if >= 80%
      if (percentage >= 80) {
        user.achievements = user.achievements || [];
        const badgeId = `quiz-${quiz.quizId}`;
        const hasBadge = user.achievements.some((a) => a.id === badgeId);
        if (!hasBadge) {
          user.achievements.push({
            id: badgeId,
            title: `${quiz.title} Ace`,
            description: `Scored ${percentage}% on ${quiz.title}!`,
            earnedAt: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
            icon: "Award",
          });
        }
      }

      await user.save();
    }

    // In-app notification
    await sendNotification({
      firebaseUid: req.user.uid,
      title: "Quiz Completed",
      message: `You scored ${score}/${total} (${percentage}%) on "${quiz.title}".`,
      type: "quiz",
      link: `/learn/skills/${quiz.skillSlug}`,
    });

    return res.status(200).json({
      success: true,
      result: {
        score,
        total,
        percentage,
        passed: percentage >= 70,
        breakdown: answerBreakdown,
        attemptId: attempt._id,
      },
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/quizzes/:id/attempts
 * List previous attempts by authenticated user for this quiz.
 */
export async function getQuizAttempts(req, res, next) {
  try {
    const quiz = await Quiz.findOne({
      $or: [{ quizId: req.params.id }, { _id: req.params.id.match(/^[0-9a-fA-F]{24}$/) ? req.params.id : null }],
    }).select("quizId");

    const targetQuizId = quiz ? quiz.quizId : req.params.id;

    const attempts = await QuizAttempt.find({
      firebaseUid: req.user.uid,
      quizId: targetQuizId,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      attempts,
    });
  } catch (err) {
    return next(err);
  }
}
