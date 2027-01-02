import Feedback from "../models/Feedback.js";
import User from "../models/User.js";
import { textWithin } from "../middleware/aiRequestLimits.js";
import { isPhilosopherId } from "../utils/philosopherPrompt.js";

// Anonymous feedback (req.user unset, via optionalAuth) carries no identity,
// so there's nothing for a psychological-data consent gate to protect — the
// note isn't linked to anyone. A signed-in user attaching their account to
// free-text feedback is the case that actually needs the same Art. 9(2)(a)
// gate MeasureResult/Conversation already use, so it's checked here rather
// than via the shared requireConsent middleware (which assumes requireAuth
// already ran and would throw on an anonymous request).
export async function postFeedback(req, res) {
  const { conversationId, philosopherId, rating, note, kind } = req.body ?? {};

  // The optional line at the end of "Deciding something?" (mobile): never
  // linked to an account, even if a token happens to be present.
  if (kind === "decision") {
    if (typeof note !== "string" || !note.trim() || note.length > 500) {
      return res.status(400).json({ error: "note must be between 1 and 500 characters" });
    }
    const saved = await Feedback.create({ kind, note: note.trim(), submittedAt: new Date().toISOString() });
    return res.json({ success: true, id: saved.id });
  }

  if (!isPhilosopherId(philosopherId) || rating === undefined) {
    return res.status(400).json({ error: "philosopherId and rating are required" });
  }

  if (typeof rating !== "number" || rating < 1 || rating > 5) {
    return res.status(400).json({ error: "rating must be a number between 1 and 5" });
  }

  if ((note != null && note !== "" && !textWithin(note, 1000)) ||
      (conversationId != null && !textWithin(conversationId, 100))) {
    return res.status(400).json({ error: "note must be 1000 characters or fewer" });
  }

  if (req.user?.id) {
    const user = await User.findOne({ id: req.user.id });
    if (!user?.consent?.psychologicalData?.given) {
      return res.status(403).json({
        error: "Consent for storing psychological data is required.",
        code: "CONSENT_REQUIRED",
      });
    }
  }

  const feedback = await Feedback.create({
    userId: req.user?.id ?? null,
    conversationId: conversationId ?? null,
    philosopherId,
    rating,
    note: note || null,
    submittedAt: new Date().toISOString(),
  });

  res.json({ success: true, id: feedback.id });
}

// Admin-only: review feedback submitted across all users.
export async function getAllFeedback(req, res) {
  res.json(await Feedback.find());
}
