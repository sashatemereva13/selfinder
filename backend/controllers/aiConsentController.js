import { signConsentToken } from "../utils/tokens.js";

// The notice's current wording (2027-01-02: it names wishes too), and the
// earlier one, which app versions already on people's phones still show and
// must keep working with.
export const AI_DISCLOSURE_VERSION = "2027-01-02";
export const ACCEPTED_DISCLOSURE_VERSIONS = [AI_DISCLOSURE_VERSION, "2026-09-26"];

export async function grantAiProcessingConsent(req, res) {
  const { accepted, version } = req.body ?? {};
  if (accepted !== true || !ACCEPTED_DISCLOSURE_VERSIONS.includes(version)) {
    return res.status(400).json({ error: "AI processing consent is required" });
  }

  const token = signConsentToken(version);
  res.json({ token, version });
}
