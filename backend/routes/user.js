import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import {
  getMe,
  exportMyData,
  deleteMe,
  grantConsent,
  withdrawConsent,
  updateEmail,
} from "../controllers/userController.js";
import { passwordCheckLimiter } from "../middleware/aiRequestLimits.js";

const router = Router();
router.use(requireAuth);

router.get("/me", getMe);
router.get("/me/data", exportMyData);
router.delete("/me", deleteMe);
router.post("/me/consent", grantConsent);
router.delete("/me/consent", withdrawConsent);
router.post("/me/email", passwordCheckLimiter, updateEmail);

export default router;
