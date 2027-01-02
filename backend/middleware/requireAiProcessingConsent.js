import { ACCEPTED_DISCLOSURE_VERSIONS } from "../controllers/aiConsentController.js";
import { verifyConsentToken } from "../utils/tokens.js";

export function requireAiProcessingConsent(req, res, next) {
  const token = req.get("X-AI-Consent");
  if (!token) {
    return res.status(403).json({ error: "AI processing consent is required", code: "AI_CONSENT_REQUIRED" });
  }

  try {
    const grant = verifyConsentToken(token);
    if (grant.purpose !== "ai_processing_consent" || !ACCEPTED_DISCLOSURE_VERSIONS.includes(grant.version)) throw new Error("Invalid consent grant");
    req.aiConsent = { version: grant.version };
    next();
  } catch {
    return res.status(403).json({ error: "AI processing consent is required", code: "AI_CONSENT_REQUIRED" });
  }
}
