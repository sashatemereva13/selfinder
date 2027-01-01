import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { requireConsent } from "../middleware/requireConsent.js";
import { getDayMoments, postDaysKeep } from "../controllers/daysController.js";

const router = Router();
router.use(requireAuth, requireConsent);
router.post("/keep", postDaysKeep);
router.get("/moments", getDayMoments);
export default router;
