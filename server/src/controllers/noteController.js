import Note from "../models/Note.js";

const VALID_TARGET_TYPES = new Set(["skill", "roadmap", "domain", "lesson", "general"]);

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * GET /api/notes
 * List user's notes with optional search and target filters.
 */
export async function getNotes(req, res, next) {
  try {
    const { search, targetType, targetId } = req.query;
    const filter = { firebaseUid: req.user.uid };

    if (typeof targetType === "string" && targetType.trim()) {
      filter.targetType = targetType.trim();
    }
    if (typeof targetId === "string" && targetId.trim()) {
      filter.targetId = targetId.trim();
    }
    if (typeof search === "string" && search.trim()) {
      const q = escapeRegex(search.trim().slice(0, 128));
      filter.$or = [
        { title: { $regex: q, $options: "i" } },
        { content: { $regex: q, $options: "i" } },
        { targetTitle: { $regex: q, $options: "i" } },
        { tags: { $in: [new RegExp(q, "i")] } },
      ];
    }

    const notes = await Note.find(filter).sort({ updatedAt: -1 });

    return res.status(200).json({
      success: true,
      notes,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/notes/:id
 * Get single note by ID. Verifies ownership.
 */
export async function getNoteById(req, res, next) {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      firebaseUid: req.user.uid,
    });

    if (!note) {
      return res.status(404).json({ success: false, message: "Note not found." });
    }

    return res.status(200).json({ success: true, note });
  } catch (err) {
    return next(err);
  }
}

/**
 * POST /api/notes
 * Create a new personal note.
 */
export async function createNote(req, res, next) {
  try {
    const { title, content, targetType, targetId, targetTitle, category, tags } = req.body || {};

    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({ success: false, message: "Note title is required." });
    }
    if (title.trim().length > 200) {
      return res.status(400).json({ success: false, message: "Note title must be 200 characters or fewer." });
    }
    if (typeof content !== "string" || !content.trim()) {
      return res.status(400).json({ success: false, message: "Note content is required." });
    }
    if (content.trim().length > 20000) {
      return res.status(400).json({ success: false, message: "Note content must be 20,000 characters or fewer." });
    }
    if (targetType !== undefined && (typeof targetType !== "string" || !VALID_TARGET_TYPES.has(targetType))) {
      return res.status(400).json({ success: false, message: "Invalid targetType." });
    }
    if (tags !== undefined && (!Array.isArray(tags) || tags.length > 20 || !tags.every((t) => typeof t === "string" && t.trim().length <= 40))) {
      return res.status(400).json({ success: false, message: "tags must be an array of up to 20 strings (40 chars max each)." });
    }

    const note = await Note.create({
      firebaseUid: req.user.uid,
      title: title.trim(),
      content: content.trim(),
      targetType: targetType || "general",
      targetId: typeof targetId === "string" ? targetId.trim().slice(0, 128) : "",
      targetTitle: typeof targetTitle === "string" ? targetTitle.trim().slice(0, 200) : "",
      category: typeof category === "string" && category.trim() ? category.trim().slice(0, 64) : "General",
      tags: Array.isArray(tags) ? tags.map((t) => t.trim()).filter(Boolean) : [],
    });

    return res.status(201).json({ success: true, message: "Note created successfully.", note });
  } catch (err) {
    return next(err);
  }
}

/**
 * PUT /api/notes/:id
 * Update an existing note. Verifies ownership.
 */
export async function updateNote(req, res, next) {
  try {
    const { title, content, targetType, targetId, targetTitle, category, tags } = req.body || {};

    if (title !== undefined) {
      if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({ success: false, message: "Note title must be a non-empty string." });
      }
      if (title.trim().length > 200) {
        return res.status(400).json({ success: false, message: "Note title must be 200 characters or fewer." });
      }
    }
    if (content !== undefined) {
      if (typeof content !== "string" || !content.trim()) {
        return res.status(400).json({ success: false, message: "Note content must be a non-empty string." });
      }
      if (content.trim().length > 20000) {
        return res.status(400).json({ success: false, message: "Note content must be 20,000 characters or fewer." });
      }
    }
    if (targetType !== undefined && (typeof targetType !== "string" || !VALID_TARGET_TYPES.has(targetType))) {
      return res.status(400).json({ success: false, message: "Invalid targetType." });
    }
    if (tags !== undefined && (!Array.isArray(tags) || tags.length > 20 || !tags.every((t) => typeof t === "string" && t.trim().length <= 40))) {
      return res.status(400).json({ success: false, message: "tags must be an array of up to 20 strings (40 chars max each)." });
    }

    const note = await Note.findOne({
      _id: req.params.id,
      firebaseUid: req.user.uid,
    });

    if (!note) {
      return res.status(404).json({ success: false, message: "Note not found." });
    }

    if (title !== undefined) note.title = title.trim();
    if (content !== undefined) note.content = content.trim();
    if (targetType !== undefined) note.targetType = targetType;
    if (typeof targetId === "string") note.targetId = targetId.trim().slice(0, 128);
    if (typeof targetTitle === "string") note.targetTitle = targetTitle.trim().slice(0, 200);
    if (typeof category === "string" && category.trim()) note.category = category.trim().slice(0, 64);
    if (Array.isArray(tags)) note.tags = tags.map((t) => t.trim()).filter(Boolean);

    await note.save();

    return res.status(200).json({ success: true, message: "Note updated successfully.", note });
  } catch (err) {
    return next(err);
  }
}

/**
 * DELETE /api/notes/:id
 * Delete note by ID. Verifies ownership.
 */
export async function deleteNote(req, res, next) {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      firebaseUid: req.user.uid,
    });

    if (!note) {
      return res.status(404).json({ success: false, message: "Note not found." });
    }

    return res.status(200).json({ success: true, message: "Note deleted successfully." });
  } catch (err) {
    return next(err);
  }
}
