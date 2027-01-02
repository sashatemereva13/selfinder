import { Router } from "express";
import { momentsLimiter } from "../middleware/aiRequestLimits.js";
import { requireAuth } from "../middleware/auth.js";
import { requireConsent } from "../middleware/requireConsent.js";
import { getDayMoments, postDaysKeep } from "../controllers/daysController.js";

const router = Router();
router.use(requireAuth, requireConsent);
router.post("/keep", momentsLimiter, postDaysKeep);
router.get("/moments", getDayMoments);
export default router;
