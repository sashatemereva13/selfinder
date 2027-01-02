import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { requireConsent } from "../middleware/requireConsent.js";
import {
  postJourneyExchange,
  getJourneySession,
  getJourneySessions,
  postJourneyPurchase,
  postJourneyKeep,
} from "../controllers/journeyController.js";
import { accountExpensiveAiLimiter, aiBudgetMiddleware, keepLimiter } from "../middleware/aiRequestLimits.js";
import { requireAiProcessingConsent } from "../middleware/requireAiProcessingConsent.js";

const router = Router();
router.use(requireAuth);
// The written Journeys, for app versions from before 2027-01-01. Every answer
// is stored as it goes, so they need "save my readings" like anything else
// that keeps someone's words (2027-01-02; before, they were stored without).
router.post("/exchange", requireConsent, requireAiProcessingConsent, accountExpensiveAiLimiter, aiBudgetMiddleware, postJourneyExchange);
router.get("/session", getJourneySession);
router.get("/sessions", getJourneySessions);
router.post("/purchase", keepLimiter, postJourneyPurchase);
router.post("/keep", keepLimiter, postJourneyKeep);
export default router;
