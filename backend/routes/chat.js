import { Router } from "express";
import { postChat, postSafetyCheck } from "../controllers/chatController.js";
import { aiBudgetMiddleware, chatLimiter, safetyCheckLimiter } from "../middleware/aiRequestLimits.js";
import { optionalAuth } from "../middleware/auth.js";
import { requireAiProcessingConsent } from "../middleware/requireAiProcessingConsent.js";

// /badge-comment and /journey-line were closed on 2027-01-02: the app stopped
// using them in June 2026, and they let anyone call the AI without consent.
const router = Router();
router.post("/safety-check", requireAiProcessingConsent, safetyCheckLimiter, postSafetyCheck);
router.post("/", requireAiProcessingConsent, optionalAuth, chatLimiter, aiBudgetMiddleware, postChat);
export default router;
