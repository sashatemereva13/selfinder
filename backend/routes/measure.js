import { Router } from "express";
import { optionalAuth, requireAuth } from "../middleware/auth.js";
import { getMeasureHistory } from "../controllers/measureController.js";
import {
  postMeasureInterview,
  postMeasureExchange,
  postMeasureKeep,
  postMeasureReading,
  postMeasureClosest,
} from "../controllers/chatController.js";
import { publicAiLimiter, publicExpensiveAiLimiter, aiBudgetMiddleware, keepLimiter } from "../middleware/aiRequestLimits.js";
import { requireAiProcessingConsent } from "../middleware/requireAiProcessingConsent.js";

const router = Router();
router.post("/reading", optionalAuth, requireAiProcessingConsent, publicAiLimiter, aiBudgetMiddleware, postMeasureReading);
router.post("/closest", optionalAuth, requireAiProcessingConsent, publicAiLimiter, aiBudgetMiddleware, postMeasureClosest);
// /interview and /exchange: the typed Measure, for app versions from before
// 2026-12-30.
router.post("/interview", optionalAuth, requireAiProcessingConsent, publicExpensiveAiLimiter, aiBudgetMiddleware, postMeasureInterview);
router.post("/exchange", optionalAuth, requireAiProcessingConsent, publicExpensiveAiLimiter, aiBudgetMiddleware, postMeasureExchange);
router.get("/history", requireAuth, getMeasureHistory);
router.post("/keep", requireAuth, keepLimiter, postMeasureKeep);
export default router;
